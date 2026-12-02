/* =========================================================================
   MESIN VIRTUAL TOUR 360° SMAN 1 SUMEDANG
   Dengan Denah Interaktif, Pemetaan Kamera Lengkap, & Ruang Spesial
   -------------------------------------------------------------------------
   - Desain transparan modern (frosted glass)
   - Semua panah navigasi mengarah lurus ke depan
   - Konektivitas penuh sesuai denah
   ========================================================================= */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const byId = Object.fromEntries(SCENES.map(s => [s.id, s]));

// Inisialisasi Marzipano Viewer
const viewer = new Marzipano.Viewer($("#pano"), {
  controls: { mouseViewMode: "drag" },
  stage: { progressive: true }
});

const cache = {};
let cur = null;
let rotating = false;
let currentMapFloor = 1; // 1, 2, atau "special"
const rot = Marzipano.autorotate({ yawSpeed: 0.03, targetPitch: 0, targetFov: PI / 2 });

/* =========================================================================
   HELPER KALIBRASI HEADING & SUDUT KOMPAS SESUAI DENAH
   ========================================================================= */
const normAngle = a => {
  while (a > PI) a -= 2 * PI;
  while (a < -PI) a += 2 * PI;
  return a;
};

function getHeading(scene, viewYaw) {
  const north = (scene && scene.northYaw !== undefined) ? scene.northYaw : 0;
  return normAngle(viewYaw - north);
}

/* =========================================================================
   FALLBACK PLACEHOLDER (JIKA FOTO BELUM ADA)
   ========================================================================= */
function placeholder(s) {
  const W = 2048, H = 1024, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const hue = (SCENES.indexOf(s) * 41 + 180) % 360;
  
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, `hsl(${hue}, 45%, 26%)`);
  gr.addColorStop(0.5, `hsl(${hue}, 38%, 48%)`);
  gr.addColorStop(0.5, `hsl(${hue}, 20%, 30%)`);
  gr.addColorStop(1, `hsl(${hue}, 25%, 16%)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  
  g.strokeStyle = "rgba(255,255,255,0.12)";
  g.lineWidth = 2;
  for (let x = 0; x <= W; x += W / 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y <= H; y += H / 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  
  g.textAlign = "center";
  g.fillStyle = "#ffffff";
  g.font = "800 64px sans-serif";
  g.fillText(s.name, W / 2, H * 0.44);
  g.font = "500 32px sans-serif";
  g.fillStyle = "rgba(255,255,255,0.8)";
  g.fillText(`File: ${s.image}`, W / 2, H * 0.44 + 50);
  return c.toDataURL("image/jpeg", 0.85);
}

function resolveImage(s) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => res(s.image);
    im.onerror = () => res(placeholder(s));
    im.src = s.image;
  });
}

/* =========================================================================
   PEMBUATAN ELEMEN HOTSPOT NAVIGASI & POI
   (Semua panah mengarah lurus ke depan / sightline)
   ========================================================================= */
function linkEl(l) {
  const b = document.createElement("button");
  const isSpecial = l.special || (byId[l.to] && byId[l.to].isSpecial);
  const isStair = l.stair;

  b.className = "hs-link" + (isSpecial ? " hs-special" : "") + (isStair ? " hs-stair" : "");
  b.setAttribute("aria-label", l.label);

  let iconHtml = "";
  if (isSpecial) {
    iconHtml = `<span class="arr arr-special"><span class="star-icon">★</span></span>`;
  } else if (isStair) {
    iconHtml = `<span class="arr arr-stair"><span class="stair-sym">${l.isUp ? "🪜 ⬆" : "🪜 ⬇"}</span></span>`;
  } else {
    // Panah lurus ke depan: SVG chevron pointing up
    iconHtml = `<span class="arr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span>`;
  }

  b.innerHTML = `${iconHtml}<span class="lb">${l.label}</span>`;
  b.onclick = (e) => {
    e.stopPropagation();
    go(l.to);
  };
  return b;
}

function poiEl(p) {
  const b = document.createElement("button");
  b.className = "hs-poi";
  b.textContent = p.icon;
  b.setAttribute("aria-label", p.title);
  b.onclick = (e) => {
    e.stopPropagation();
    $("#cIcon").textContent = p.icon;
    $("#cT").textContent = p.title;
    $("#cP").textContent = p.text;
    $("#card").classList.add("on");
  };
  return b;
}

/* =========================================================================
   MEMBANGUN SCENE MARZIPANO
   ========================================================================= */
async function build(s) {
  if (cache[s.id]) return cache[s.id];
  const url = await resolveImage(s);
  const source = Marzipano.ImageUrlSource.fromString(url);
  const geometry = new Marzipano.EquirectGeometry([{ width: 4096 }]);
  const limiter = Marzipano.RectilinearView.limit.traditional(4096, 110 * PI / 180);
  const view = new Marzipano.RectilinearView({ yaw: s.yaw || 0, pitch: 0, fov: 1.35 }, limiter);
  const scene = viewer.createScene({ source, geometry, view });
  const hc = scene.hotspotContainer();
  
  s.links.forEach(l => hc.createHotspot(linkEl(l), { yaw: l.yaw, pitch: l.pitch ?? 0.16 }));
  (s.info || []).forEach(p => hc.createHotspot(poiEl(p), { yaw: p.yaw, pitch: p.pitch }));
  
  view.addEventListener("change", () => {
    if (cur && cur.s === s) {
      const heading = getHeading(s, view.yaw());
      const deg = -heading * 180 / PI;
      $("#needle").style.transform = `rotate(${deg}deg)`;
      updateActivePinRadar(heading);
    }
  });

  return cache[s.id] = { s, scene, view };
}

/* =========================================================================
   PINDAH RUANGAN (go)
   ========================================================================= */
async function go(id, targetYaw) {
  const s = byId[id];
  if (!s) return;
  
  $("#loader").classList.remove("off");
  const r = await build(s);
  
  let nextYaw;
  if (targetYaw !== undefined && targetYaw !== null) {
    nextYaw = targetYaw;
  } else if (cur && cur.s) {
    // Pertahankan orientasi perspektif pandangan (world heading) agar tidak tiba-tiba melihat ke belakang
    const currentHeading = getHeading(cur.s, cur.view.yaw());
    const destNorth = (s.northYaw !== undefined) ? s.northYaw : 0;
    nextYaw = normAngle(currentHeading + destNorth);
  } else {
    nextYaw = (s.yaw || 0);
  }

  r.view.setParameters({ yaw: nextYaw, pitch: 0, fov: 1.35 });
  r.scene.switchTo({ transitionDuration: 750 });
  cur = r;
  
  // Update UI & badge
  $("#card").classList.remove("on");
  $("#tName").textContent = s.name;
  $("#tCat").textContent = CATS[s.cat] ? CATS[s.cat].name : "";
  
  const badge = $("#tBadge");
  if (s.isSpecial) {
    badge.textContent = "⭐ RUANG SPESIAL";
    badge.className = "title-badge special";
  } else if (s.floor === 2) {
    badge.textContent = "LANTAI 2";
    badge.className = "title-badge lt2";
  } else {
    badge.textContent = "LANTAI 1";
    badge.className = "title-badge lt1";
  }

  // Update seleksi di sidebar
  $$(".sc").forEach(b => b.classList.toggle("on", b.dataset.id === id));
  
  // Update tombol D-Pad
  $$("#dpad button").forEach(b => {
    b.disabled = s.links.length === 0;
  });
  
  history.replaceState(null, "", "#" + id);
  document.title = `${s.name} · Virtual Tour SMAN 1 Sumedang`;
  const initialHeading = getHeading(s, nextYaw);
  $("#needle").style.transform = `rotate(${-initialHeading * 180 / PI}deg)`;
  
  // Sinkronisasi Denah Interaktif
  syncMinimapWithScene(s);

  $("#loader").classList.add("off");
  if (innerWidth < 760) $("#panel").classList.add("off");
  
  // Preload tetangga
  s.links.forEach(l => byId[l.to] && build(byId[l.to]));
}

/* Navigasi cerdas arah pandang (D-Pad & Keyboard) */
function step(d) {
  if (!cur || !cur.s.links || !cur.s.links.length) return;

  // Prioritaskan link terdekat dengan arah pandang kamera saat ini
  const viewYaw = cur.view.yaw();
  let targetAngle = viewYaw;
  if (d === "forward") targetAngle = viewYaw;
  else if (d === "right") targetAngle = viewYaw + PI / 2;
  else if (d === "left") targetAngle = viewYaw - PI / 2;
  else if (d === "back") targetAngle = viewYaw + PI;

  targetAngle = normAngle(targetAngle);

  let bestLink = null;
  let minDiff = Infinity;
  cur.s.links.forEach(l => {
    const diff = Math.abs(normAngle(l.yaw - targetAngle));
    if (diff < minDiff) {
      minDiff = diff;
      bestLink = l;
    }
  });

  if (bestLink) go(bestLink.to);
}

/* =========================================================================
   MODUL DENAH INTERAKTIF & MINIMAP (FLOOR PLAN)
   ========================================================================= */
function initMinimap() {
  renderMinimapPins(currentMapFloor);

  // Tab switch
  $$(".map-tab").forEach(tab => {
    tab.onclick = () => {
      $$(".map-tab").forEach(t => t.classList.remove("on"));
      tab.classList.add("on");
      const f = tab.dataset.floor;
      currentMapFloor = f === "special" ? "special" : parseInt(f, 10);
      renderMinimapPins(currentMapFloor);
    };
  });

  // Tombol expand/fullscreen denah
  $("#mapExpand").onclick = () => {
    const mm = $("#minimap");
    const isExpanded = mm.classList.toggle("expanded");
    $("#mapExpand").textContent = isExpanded ? "🗗" : "⛶";
  };

  // Tombol tutup denah
  $("#mapClose").onclick = () => {
    $("#minimap").classList.remove("on");
    $("#bMap").classList.remove("active");
    $("#mapMiniToggle").classList.add("show");
  };

  // Tombol mini toggle
  $("#mapMiniToggle").onclick = () => {
    $("#minimap").classList.add("on");
    $("#bMap").classList.add("active");
    $("#mapMiniToggle").classList.remove("show");
  };

  // Tombol toolbar denah
  $("#bMap").onclick = () => {
    const mm = $("#minimap");
    const isOn = mm.classList.toggle("on");
    $("#bMap").classList.toggle("active", isOn);
    $("#mapMiniToggle").classList.toggle("show", !isOn);
  };

  // Tombol di sidebar untuk membuka denah
  $("#pQuickMap").onclick = () => {
    $("#minimap").classList.add("on");
    $("#bMap").classList.add("active");
    $("#mapMiniToggle").classList.remove("show");
    if (innerWidth < 760) $("#panel").classList.add("off");
  };
}

function renderMinimapPins(floorMode) {
  const img = $("#mapImg");
  const pinsContainer = $("#mapPins");
  pinsContainer.innerHTML = "";

  if (floorMode === 2) {
    img.src = "assets/img/denah_lt2.png";
    $("#mapHeading").textContent = "Denah Lantai 2";
    $("#mapSub").textContent = "Pemetaan Kamera Titik 8.1 - 8.14 & Ruang BK";
  } else if (floorMode === "special") {
    img.src = "assets/img/denah_lt1.png";
    $("#mapHeading").textContent = "Ruang Spesial & Fasilitas";
    $("#mapSub").textContent = "Masjid, Lab Komputer, Lab IPA, Ruang Kelas, Aula, Lapangan";
  } else {
    img.src = "assets/img/denah_lt1.png";
    $("#mapHeading").textContent = "Denah Lantai 1";
    $("#mapSub").textContent = "Pemetaan Kamera Titik 1-7, 5.x, 6.x, 7.x";
  }

  // Filter scenes sesuai lantai
  const scenesToShow = SCENES.filter(s => {
    if (!s.mapPos) return false;
    if (floorMode === "special") return s.isSpecial;
    if (floorMode === 2) return s.mapPos.floor === 2;
    return s.mapPos.floor === 1;
  });

  scenesToShow.forEach(s => {
    const pin = document.createElement("button");
    const isActive = cur && cur.s.id === s.id;
    const isSpecial = s.isSpecial;

    pin.className = "map-pin" + (isActive ? " active" : "") + (isSpecial ? " pin-special" : "");
    pin.style.left = `${s.mapPos.x}%`;
    pin.style.top = `${s.mapPos.y}%`;
    pin.dataset.id = s.id;
    pin.title = `${s.name} (${CATS[s.cat].name})`;

    let content = "";
    if (isSpecial) {
      content = `<span class="pin-star">★</span><span class="pin-txt">${s.code || s.name}</span>`;
    } else {
      content = `<span class="pin-txt">${s.code || s.id}</span>`;
    }

    if (isActive) {
      content += `<div class="radar-cone"></div><div class="pin-pulse"></div>`;
    }

    pin.innerHTML = content;
    pin.onclick = (e) => {
      e.stopPropagation();
      go(s.id);
    };

    pinsContainer.appendChild(pin);
  });

  if (cur) updateActivePinRadar(getHeading(cur.s, cur.view.yaw()));
}

function updateActivePinRadar(heading) {
  const cone = $(".map-pin.active .radar-cone");
  if (cone) {
    const deg = heading * 180 / PI;
    cone.style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;
  }
}

function syncMinimapWithScene(s) {
  if (!s.mapPos) return;
  const targetFloor = s.mapPos.floor || 1;
  
  if (currentMapFloor !== "special" && currentMapFloor !== targetFloor) {
    currentMapFloor = targetFloor;
    $$(".map-tab").forEach(t => {
      t.classList.toggle("on", parseInt(t.dataset.floor, 10) === targetFloor);
    });
    renderMinimapPins(targetFloor);
  } else {
    renderMinimapPins(currentMapFloor);
  }
}

/* =========================================================================
   SIDEBAR & PENCARIAN RUANGAN
   ========================================================================= */
function initSidebar() {
  renderSidebarList("");

  $("#searchBox").oninput = (e) => {
    const q = e.target.value.trim().toLowerCase();
    $("#clearSearch").style.display = q ? "block" : "none";
    renderSidebarList(q);
  };

  $("#clearSearch").onclick = () => {
    $("#searchBox").value = "";
    $("#clearSearch").style.display = "none";
    renderSidebarList("");
    $("#searchBox").focus();
  };

  $("#list").onclick = e => {
    const b = e.target.closest(".sc");
    if (b) go(b.dataset.id);
  };

  $("#hide").onclick = () => $("#panel").classList.add("off");
  $("#toggle").onclick = () => $("#panel").classList.remove("off");
}

function renderSidebarList(filterQuery) {
  let html = "";
  const catOrder = ["spesial", "depan", "timur", "tengah", "barat", "lt2"];

  catOrder.forEach(k => {
    let items = SCENES.filter(s => s.cat === k);
    if (filterQuery) {
      items = items.filter(s => 
        s.name.toLowerCase().includes(filterQuery) ||
        s.id.toLowerCase().includes(filterQuery) ||
        (s.code && s.code.toLowerCase().includes(filterQuery)) ||
        (CATS[s.cat] && CATS[s.cat].name.toLowerCase().includes(filterQuery))
      );
    }
    if (!items.length) return;

    const isSpec = k === "spesial";
    html += `<div class="grp ${isSpec ? "grp-special" : ""}">
      <span class="grp-icon">${CATS[k].icon}</span>
      <span class="grp-title">${CATS[k].name}</span>
      <span class="grp-count">${items.length} titik</span>
    </div>`;

    html += items.map(s => {
      const isCur = cur && cur.s.id === s.id;
      const specClass = s.isSpecial ? " sc-special" : "";
      return `<button class="sc${isCur ? " on" : ""}${specClass}" data-id="${s.id}">
        <span class="ic">${s.isSpecial ? "★" : (s.floor === 2 ? "🏢" : "📍")}</span>
        <div class="sc-info">
          <span class="sc-name">${s.name}</span>
          <span class="sc-sub">${s.code ? `Kode: ${s.code}` : ''} &bull; ${s.floor ? `Lt ${s.floor}` : ''}</span>
        </div>
      </button>`;
    }).join("");
  });

  if (!html && filterQuery) {
    html = `<div class="search-empty">Tidak ada ruangan/titik yang cocok dengan "<b>${filterQuery}</b>"</div>`;
  }

  $("#list").innerHTML = html;
}

/* =========================================================================
   KONTROL UMUM & EVENT LISTENERS
   ========================================================================= */
function initControls() {
  // D-Pad
  $$("#dpad button").forEach(b => b.onclick = () => step(b.dataset.d));

  // Keyboard
  addEventListener("keydown", e => {
    if (["input", "textarea"].includes(document.activeElement.tagName.toLowerCase())) return;
    const m = {
      ArrowUp: "forward", KeyW: "forward",
      ArrowDown: "back", KeyS: "back",
      ArrowLeft: "left", KeyA: "left",
      ArrowRight: "right", KeyD: "right"
    };
    if (m[e.code] || m[e.key]) {
      e.preventDefault();
      step(m[e.code] || m[e.key]);
    }
    if (e.key === "m" || e.key === "M") {
      $("#bMap").click();
    }
  });

  // Dialog card close
  $("#cClose").onclick = () => $("#card").classList.remove("on");

  // Zoom controls
  $("#bIn").onclick = () => cur && cur.view.setFov(Math.max(0.5, cur.view.fov() - 0.2));
  $("#bOut").onclick = () => cur && cur.view.setFov(Math.min(1.9, cur.view.fov() + 0.2));

  // Fullscreen
  $("#bFs").onclick = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Auto rotate
  $("#bRot").onclick = () => {
    rotating = !rotating;
    $("#bRot").classList.toggle("active", rotating);
    rotating ? viewer.startMovement(rot) : viewer.stopMovement();
  };

  $("#pano").addEventListener("pointerdown", () => {
    if (rotating) {
      rotating = false;
      $("#bRot").classList.remove("active");
      viewer.stopMovement();
    }
  });

  // SHIFT + Klik: Inspector koordinat (alat bantu presisi)
  $("#pano").addEventListener("click", e => {
    if (!e.shiftKey || !cur) return;
    const c = cur.view.screenToCoordinates({ x: e.clientX, y: e.clientY });
    const t = `yaw: ${c.yaw.toFixed(2)}, pitch: ${c.pitch.toFixed(2)}`;
    console.log(`[Shift+Click Coordinate] ${cur.s.id} -> ${t}`);
    const el = $("#toast");
    el.innerHTML = `📍 Koordinat: <b>${t}</b>`;
    el.classList.add("on");
    setTimeout(() => el.classList.remove("on"), 3500);
  });
}

/* =========================================================================
   BOOTSTRAP APLIKASI
   ========================================================================= */
initControls();
initSidebar();
initMinimap();

// Jalankan dari URL hash atau scene pertama
const startId = (location.hash.slice(1) in byId) ? location.hash.slice(1) : "1";
go(startId);
