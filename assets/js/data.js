/* =========================================================================
   KONFIGURASI VIRTUAL TOUR 360° SMAN 1 SUMEDANG
   Berdasarkan Denah & Mapping Kamera Resmi SMAN 1 Sumedang
   -------------------------------------------------------------------------
   - Orientasi (yaw) dan arah maju/mundur/kiri/kanan presisi sesuai foto asli
   - Dukungan sightline transisi alami (targetYaw & dir)
   - Tombol transparan kaca modern (frosted glass)
   - Semua panah navigasi mengarah lurus ke depan
   ========================================================================= */

const PI = Math.PI;

const CATS = {
  spesial: { name: "⭐ Ruang Spesial", icon: "⭐", desc: "Fasilitas unggulan & ruangan khusus interior" },
  depan: { name: "Gerbang & Depan (Lt 1)", icon: "🏫", desc: "Jalan utama, gerbang masuk, dan halaman depan sekolah" },
  timur: { name: "Koridor Timur (Lt 1)", icon: "🧭", desc: "Selasar TU, Multimedia, Perpustakaan, dan Kantin" },
  tengah: { name: "Koridor Tengah & Belakang (Lt 1)", icon: "🏛️", desc: "Selasar lobi, depan Graha Adinira, dan akses Masjid" },
  barat: { name: "Koridor Barat (Lt 1)", icon: "🏫", desc: "Selasar Ruang Guru, BK, UKS, OSIS, dan kelas sisi barat" },
  lt2: { name: "Lantai 2", icon: "🏢", desc: "Koridor, ruang kelas lantai atas, dan balkon lapangan" }
};

const SCENES = [
  /* =========================================================================
     ⭐ RUANG SPESIAL (Interior Khusus & Fasilitas Utama)
     ========================================================================= */
  {
    id: "masjid",
    name: "Masjid Nurul Ilmi",
    code: "Masjid",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/MASJID.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 41.0, y: 28.0, floor: 1, isSpecial: true },
    links: [
      { to: "6.6", yaw: PI, pitch: 0.15, dir: "back", targetYaw: PI, label: "Keluar ke Lorong Parkir Belakang (6.6)" },
      { to: "7.8", yaw: -PI / 2, pitch: 0.15, dir: "left", targetYaw: PI, label: "Keluar ke Samping Kelas 11-2 (7.8)" },
      { to: "6.3", yaw: PI / 2, pitch: 0.15, dir: "right", targetYaw: -0.9, label: "Keluar ke Koridor Depan Lab Fisika (6.3)" }
    ],
    info: [
      { icon: "🕌", yaw: 0, pitch: -0.08, title: "Masjid Nurul Ilmi SMAN 1 Sumedang", text: "Pusat kegiatan ibadah, kajian keislaman, shalat berjamaah, dan pembinaan karakter religius seluruh sivitas akademika SMAN 1 Sumedang." },
      { icon: "📖", yaw: 1.2, pitch: 0, title: "Fasilitas Ibadah", text: "Dilengkapi karpet saf yang bersih, mimbar kayu berukir, sistem audio mumpuni, serta tempat wudhu terpisah putra dan putri." }
    ]
  },

  {
    id: "labkom",
    name: "Laboratorium Komputer",
    code: "Lab Kom",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/LAB_KOMPUTER.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 14.0, y: 77.0, floor: 1, isSpecial: true },
    links: [
      { to: "7", yaw: PI, pitch: 0.16, dir: "back", targetYaw: 0, label: "Keluar ke Halaman Depan Barat (Titik 7)" },
      { to: "7.1", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: -1.4, label: "Keluar ke Koridor Ruang Guru (Titik 7.1)" }
    ],
    info: [
      { icon: "💻", yaw: 0, pitch: -0.05, title: "Laboratorium Komputer Modern", text: "Pusat pembelajaran Informatika, Asesmen Nasional Berbasis Komputer (ANBK), ujian daring, dan riset digital peserta didik." },
      { icon: "⚡", yaw: 1.5, pitch: 0.05, title: "Fasilitas Komputer", text: "Dilengkapi puluhan PC All-in-One modern, pendingin ruangan (AC), proyektor, dan koneksi internet serat optik berkecepatan tinggi." }
    ]
  },

  {
    id: "labipa",
    name: "Laboratorium IPA & Sains",
    code: "Lab IPA",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/labkelas.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 41.0, y: 36.2, floor: 1, isSpecial: true },
    links: [
      { to: "6.3", yaw: PI, pitch: 0.16, dir: "back", targetYaw: -0.9, label: "Keluar ke Koridor Lab Fisika (Titik 6.3)" },
      { to: "6.5", yaw: PI / 2, pitch: 0.16, dir: "right", targetYaw: 1.57, label: "Keluar ke Koridor Lab Kimia (Titik 6.5)" },
      { to: "5.7", yaw: -PI / 2, pitch: 0.16, dir: "left", targetYaw: 0, label: "Keluar ke Koridor Timur (Titik 5.7)" },
      { to: "8.12", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Akses ke Koridor Lantai 2 (Titik 8.12)" }
    ],
    info: [
      { icon: "🔬", yaw: 0, pitch: -0.05, title: "Laboratorium IPA Terpadu", text: "Laboratorium untuk praktikum Fisika, Kimia, dan Biologi dengan meja peraga ergonomis, layar monitor, dan alat peraga sains mutakhir." }
    ]
  },

  {
    id: "kelas",
    name: "Ruang Kelas Siswa",
    code: "Kelas",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/kelas.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 73.0, y: 63.0, floor: 1, isSpecial: true },
    links: [
      { to: "5.3", yaw: PI, pitch: 0.16, dir: "back", targetYaw: 2.4, label: "Keluar ke Koridor Timur (Titik 5.3)" },
      { to: "7.2", yaw: PI / 2, pitch: 0.16, dir: "right", targetYaw: PI, label: "Keluar ke Koridor Barat (Titik 7.2)" },
      { to: "7.7", yaw: 1.0, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Keluar ke Depan Kelas 11-1 (Titik 7.7)" },
      { to: "8.6", yaw: -PI / 2, pitch: 0.16, dir: "left", targetYaw: PI, label: "Keluar ke Koridor Lt 2 Samping Aula (8.6)" },
      { to: "8.13", yaw: -1.0, pitch: 0.16, dir: "left", targetYaw: 0, label: "Keluar ke Koridor Lt 2 Timur (Titik 8.13)" }
    ],
    info: [
      { icon: "📚", yaw: 0, pitch: -0.08, title: "Ruang Kelas Modern", text: "Ruang belajar representatif dilengkapi papan tulis ganda, proyektor LCD, pendingin ruangan, ventilasi alami yang sejuk, dan meja kursi ergonomis." }
    ]
  },

  {
    id: "ruangbk",
    name: "Ruang Bimbingan Konseling (BK)",
    code: "Ruang BK",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/RUANG BK.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 18.5, y: 65.0, floor: 2, isSpecial: true },
    links: [
      { to: "7.2", yaw: PI, pitch: 0.16, dir: "back", targetYaw: PI, label: "Keluar ke Koridor Lantai 1 (Titik 7.2)" },
      { to: "8.5", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Keluar ke Tangga Lantai 2 (Titik 8.5)" }
    ],
    info: [
      { icon: "🤝", yaw: 0, pitch: -0.05, title: "Ruang Bimbingan & Konseling", text: "Tempat bimbingan karir, konsultasi akademik, dan layanan konseling psikologis bagi seluruh peserta didik dengan suasana nyaman dan privat." }
    ]
  },

  {
    id: "aula",
    name: "Graha Adinira (Aula Serbaguna)",
    code: "Aula",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/AULA.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 49.1, y: 56.0, floor: 1, isSpecial: true },
    links: [
      { to: "6.2", yaw: PI, pitch: 0.16, dir: "back", targetYaw: 0, label: "Pintu Depan / Menuju Lobi (Titik 6.2)" },
      { to: "5.4", yaw: PI / 2, pitch: 0.16, dir: "right", targetYaw: 2.2, label: "Pintu Samping Timur (Titik 5.4)" },
      { to: "7.3", yaw: -PI / 2, pitch: 0.16, dir: "left", targetYaw: PI, label: "Pintu Samping Barat (Titik 7.3)" }
    ],
    info: [
      { icon: "🏛️", yaw: 0, pitch: -0.05, title: "Graha Adinira SMAN 1 Sumedang", text: "Gedung serbaguna megah tempat berlangsungnya kegiatan wisuda, seminar, pentas seni, perlombaan olahraga indoor, dan pertemuan resmi." }
    ]
  },

  {
    id: "lapai",
    name: "Lapangan Upacara & Olahraga",
    code: "Lapai",
    cat: "spesial",
    floor: 1,
    isSpecial: true,
    image: "assets/panos/lapai.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 49.3, y: 40.4, floor: 1, isSpecial: true },
    links: [
      { to: "6.4", yaw: 0, pitch: 0.15, dir: "forward", targetYaw: 2.2, label: "Koridor Depan Ruang Arsip (Titik 6.4)" },
      { to: "6.3", yaw: -0.6, pitch: 0.15, dir: "left", targetYaw: -0.9, label: "Koridor Depan Lab Fisika (Titik 6.3)" },
      { to: "6.5", yaw: 0.6, pitch: 0.15, dir: "right", targetYaw: 1.57, label: "Koridor Depan Lab Kimia (Titik 6.5)" },
      { to: "5.5", yaw: PI / 2, pitch: 0.15, dir: "right", targetYaw: PI, label: "Koridor Sisi Timur (Titik 5.5)" },
      { to: "7.5", yaw: -PI / 2, pitch: 0.15, dir: "left", targetYaw: PI, label: "Koridor Sisi Barat (Titik 7.5)" },
      { to: "7.4", yaw: -2.3, pitch: 0.15, dir: "back", targetYaw: PI, label: "Koridor Samping Lapangan Barat Daya (7.4)" }
    ],
    info: [
      { icon: "⚽", yaw: 0, pitch: -0.05, title: "Lapangan Utama Sekolah", text: "Pusat upacara bendera hari Senin, peringatan hari nasional, serta sarana olahraga bola basket, voli, dan futsal." }
    ]
  },

  /* =========================================================================
     🏫 GERBANG & HALAMAN DEPAN (LANTAI 1)
     ========================================================================= */
  {
    id: "1",
    name: "Titik 1 · Jalan Raya Luar Gerbang",
    code: "1",
    cat: "depan",
    floor: 1,
    image: "assets/panos/1.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 45.1, y: 94.0, floor: 1 },
    links: [
      { to: "2", yaw: 0, pitch: 0.15, dir: "forward", targetYaw: 0, label: "Maju ke Pintu Gerbang Luar (Titik 2)" }
    ],
    info: [
      { icon: "ℹ️", yaw: 0, pitch: -0.05, title: "Jalan Luar SMAN 1 Sumedang", text: "Akses jalan protokol menuju gerbang utama SMAN 1 Sumedang. Arahkan pandangan ke depan untuk masuk." }
    ]
  },

  {
    id: "2",
    name: "Titik 2 · Pintu Gerbang Luar",
    code: "2",
    cat: "depan",
    floor: 1,
    image: "assets/panos/2.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 66.1, y: 94.5, floor: 1 },
    links: [
      { to: "3", yaw: 0, pitch: 0.15, dir: "forward", targetYaw: PI, label: "Masuk ke Gapura Utama (Titik 3)" },
      { to: "1", yaw: PI, pitch: 0.15, dir: "back", targetYaw: PI, label: "Kembali ke Jalan Raya (Titik 1)" }
    ],
    info: []
  },

  {
    id: "3",
    name: "Titik 3 · Gerbang Utama Sekolah",
    code: "3",
    cat: "depan",
    floor: 1,
    image: "assets/panos/3.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 66.1, y: 87.4, floor: 1 },
    links: [
      { to: "4", yaw: PI, pitch: 0.15, dir: "forward", targetYaw: 2.2, label: "Masuk ke Halaman Depan & Satpam (Titik 4)" },
      { to: "2", yaw: 0, pitch: 0.15, dir: "back", targetYaw: PI, label: "Keluar ke Gerbang Luar (Titik 2)" }
    ],
    info: [
      { icon: "🏫", yaw: PI, pitch: -0.05, title: "Gerbang Utama", text: "Pintu gerbang kehormatan SMAN 1 Sumedang." }
    ]
  },

  {
    id: "4",
    name: "Titik 4 · Halaman Depan & Pos Satpam",
    code: "4",
    cat: "depan",
    floor: 1,
    image: "assets/panos/4.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 66.1, y: 82.9, floor: 1 },
    links: [
      { to: "6", yaw: 2.45, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Menuju Lobi Utama Tengah (Titik 6)" },
      { to: "5", yaw: 1.35, pitch: 0.16, dir: "right", targetYaw: 0.1, label: "Menuju Sayap Timur / Koperasi (Titik 5)" },
      { to: "3", yaw: 0, pitch: 0.18, dir: "back", targetYaw: 0, label: "Kembali ke Gerbang Utama (Titik 3)" }
    ],
    info: [
      { icon: "👮", yaw: -0.5, pitch: 0.05, title: "Pos Pengamanan & Satpam", text: "Pos keamanan 24 jam untuk melayani tamu dan menjaga ketertiban lingkungan sekolah." }
    ]
  },

  {
    id: "5",
    name: "Titik 5 · Halaman Depan Timur (Koperasi & TU)",
    code: "5",
    cat: "depan",
    floor: 1,
    image: "assets/panos/5.jpg",
    yaw: 0.1,
    northYaw: 0.1,
    mapPos: { x: 66.1, y: 76.9, floor: 1 },
    links: [
      { to: "5.1", yaw: -0.3, pitch: 0.15, dir: "forward", targetYaw: 2.3, label: "Masuk Koridor Tata Usaha (Titik 5.1)" },
      { to: "6", yaw: -2, pitch: 0.16, dir: "left", targetYaw: 1.57, label: "Menuju Lobi Utama Tengah (Titik 6)" },
      { to: "4", yaw: 3, pitch: 0.18, dir: "back", targetYaw: 0, label: "Kembali ke Pos Satpam (Titik 4)" }
    ],
    info: []
  },

  {
    id: "6",
    name: "Titik 6 · Halaman Depan Tengah (Lobi Utama)",
    code: "6",
    cat: "depan",
    floor: 1,
    image: "assets/panos/6.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 49.5, y: 77.2, floor: 1 },
    links: [
      { to: "6.1", yaw: 0, pitch: 0.15, dir: "forward", targetYaw: -0.3, label: "Masuk Selasar Kantor & Ruang Piket (Titik 6.1)" },
      { to: "5", yaw: 1.57, pitch: 0.16, dir: "right", targetYaw: -2.5, label: "Ke Halaman Sisi Timur (Titik 5)" },
      { to: "7", yaw: -1.57, pitch: 0.16, dir: "left", targetYaw: 1.57, label: "Ke Halaman Sisi Barat (Titik 7)" },
      { to: "4", yaw: PI, pitch: 0.18, dir: "back", targetYaw: 0, label: "Menuju Pos Satpam & Gerbang (Titik 4)" }
    ],
    info: [
      { icon: "🏆", yaw: 0, pitch: -0.05, title: "Gedung Utama SMAN 1 Sumedang", text: "Gedung pusat administrasi pimpinan, Ruang Kepala Sekolah, dan pusat layanan terpadu." }
    ]
  },

  {
    id: "7",
    name: "Titik 7 · Halaman Depan Barat (R. Guru & Lab)",
    code: "7",
    cat: "depan",
    floor: 1,
    image: "assets/panos/7.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 30.3, y: 77.4, floor: 1 },
    links: [
      { to: "7.1", yaw: 0, pitch: 0.15, dir: "forward", targetYaw: -1.4, label: "Masuk Koridor Ruang Guru (Titik 7.1)" },
      { to: "6", yaw: 1.57, pitch: 0.16, dir: "right", targetYaw: -1.57, label: "Menuju Lobi Utama Tengah (Titik 6)" },
      { to: "labkom", yaw: -1.57, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Laboratorium Komputer", special: true }
    ],
    info: []
  },

  /* =========================================================================
     🧭 KORIDOR TIMUR (LANTAI 1, SERIES 5.x)
     ========================================================================= */
  {
    id: "5.1",
    name: "Titik 5.1 · Koridor Depan R. TU & R. Kepsek",
    code: "5.1",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.1.jpg",
    yaw: 2.3,
    northYaw: 2.3,
    mapPos: { x: 67.0, y: 73.1, floor: 1 },
    links: [
      { to: "5.2", yaw: 2.3, pitch: 0.16, dir: "forward", targetYaw: 2.8, label: "Lanjut ke Depan R. Multimedia (Titik 5.2)" },
      { to: "6.1", yaw: -3.0, pitch: 0.14, dir: "left", targetYaw: 2.8, label: "Selasar Kantor Tengah (Titik 6.1)" },
      { to: "5", yaw: -0.85, pitch: 0.16, dir: "back", targetYaw: 3.0, label: "Keluar ke Halaman Timur (Titik 5)" }
    ],
    info: []
  },

  {
    id: "5.2",
    name: "Titik 5.2 · Koridor Depan R. Meeting & Multimedia",
    code: "5.2",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.2.jpg",
    yaw: 2.8,
    northYaw: 2.8,
    mapPos: { x: 67.1, y: 68.7, floor: 1 },
    links: [
      { to: "5.3", yaw: 2.8, pitch: 0.16, dir: "forward", targetYaw: 2.4, label: "Menuju Tangga Timur & Ruang 12-8 (Titik 5.3)" },
      { to: "6.2", yaw: -1.6, pitch: 0.14, dir: "left", targetYaw: -1.57, label: "Selasar Depan Graha Adinira (Titik 6.2)" },
      { to: "5.1", yaw: -0.3, pitch: 0.16, dir: "back", targetYaw: -0.85, label: "Kembali ke Koridor TU (Titik 5.1)" }
    ],
    info: []
  },

  {
    id: "5.3",
    name: "Titik 5.3 · Koridor Tangga Timur & Ruang 12-8",
    code: "5.3",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.3.jpg",
    yaw: -0.8,
    northYaw: -0.8,
    mapPos: { x: 71.0, y: 66.3, floor: 1 },
    links: [
      { to: "5.4", yaw: -0.8, pitch: 0.16, dir: "forward", targetYaw: 2.2, label: "Lanjut ke Samping Graha Adinira (Titik 5.4)" },
      { to: "8.1", yaw: 0.75, pitch: 0.10, dir: "right", targetYaw: -0.6, label: "🪜 Naik Tangga ke Lantai 2 (Titik 8.1)", stair: true, isUp: true },
      { to: "kelas", yaw: -0.75, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Ruang Kelas Siswa", special: true },
      { to: "5.2", yaw: -2.4, pitch: 0.16, dir: "back", targetYaw: -0.3, label: "Kembali ke Koridor Meeting (Titik 5.2)" }
    ],
    info: []
  },

  {
    id: "5.4",
    name: "Titik 5.4 · Koridor Samping Graha Adinira Timur",
    code: "5.4",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.4.jpg",
    yaw: 1.6,
    northYaw: 1.6,
    mapPos: { x: 67.2, y: 59.7, floor: 1 },
    links: [
      { to: "5.5", yaw: 1.6, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Menuju Samping Lapangan Upacara (Titik 5.5)" },
      { to: "aula", yaw: 0, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk Graha Adinira (Aula)", special: true },
      { to: "5.3", yaw: -1.6, pitch: 0.16, dir: "back", targetYaw: -2.4, label: "Kembali ke Tangga Timur (Titik 5.3)" }
    ],
    info: []
  },

  {
    id: "5.5",
    name: "Titik 5.5 · Koridor Samping Lapangan Timur",
    code: "5.5",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.5.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 67.0, y: 43.5, floor: 1 },
    links: [
      { to: "5.6", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Menuju Depan Perpustakaan (Titik 5.6)" },
      { to: "lapai", yaw: 1.4, pitch: 0.14, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Lapangan Upacara", special: true },
      { to: "5.4", yaw: 0, pitch: 0.16, dir: "back", targetYaw: -1.1, label: "Kembali ke Samping Aula (Titik 5.4)" }
    ],
    info: []
  },

  {
    id: "5.6",
    name: "Titik 5.6 · Koridor Depan Perpustakaan",
    code: "5.6",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.6.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 67.0, y: 38.3, floor: 1 },
    links: [
      { to: "5.7", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: 1.75, label: "Lanjut ke Ujung Timur Lantai 1 (Titik 5.7)" },
      { to: "8.13", yaw: 1.3, pitch: 0.10, dir: "right", targetYaw: 0, label: "🪜 Naik Tangga ke Lantai 2 (Titik 8.13)", stair: true, isUp: true },
      { to: "5.5", yaw: 0, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Samping Lapangan (Titik 5.5)" }
    ],
    info: [
      { icon: "📖", yaw: PI / 2, pitch: 0, title: "Perpustakaan Sekolah", text: "Perpustakaan SMAN 1 Sumedang dengan koleksi buku pelajaran, fiksi, jurnal ilmiah, dan ruang baca nyaman." }
    ]
  },

  {
    id: "5.7",
    name: "Titik 5.7 · Koridor Ujung Timur Lantai 1",
    code: "5.7",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.7.jpg",
    yaw: -PI / 2,
    northYaw: -PI / 2,
    mapPos: { x: 67.1, y: 28.1, floor: 1 },
    links: [
      { to: "6.5", yaw: 1.75, pitch: 0.16, dir: "left", targetYaw: 1.57, label: "Menuju Koridor Lab Kimia (Titik 6.5)" },
      { to: "5.8", yaw: 0, pitch: 0.16, dir: "right", targetYaw: -1.57, label: "Menuju Samping Kantin & WC (Titik 5.8)" },
      { to: "labipa", yaw: 2.2, pitch: 0.12, dir: "forward", targetYaw: 0, label: "⭐ Masuk ke Laboratorium IPA", special: true },
      { to: "5.6", yaw: PI / 2, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Perpustakaan (Titik 5.6)" }
    ],
    info: []
  },

  {
    id: "5.8",
    name: "Titik 5.8 · Selasar Samping R. Ambalan & WC Putra",
    code: "5.8",
    cat: "timur",
    floor: 1,
    image: "assets/panos/5.8.jpg",
    yaw: -1.57,
    northYaw: 0,
    mapPos: { x: 88.7, y: 27.4, floor: 1 },
    links: [
      { to: "5.7", yaw: -1.57, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Koridor Timur Utama (Titik 5.7)" }
    ],
    info: [
      { icon: "🏕️", yaw: 0, pitch: -0.05, title: "Ruang Ambalan Pramuka & Kantin", text: "Area markas kegiatan Pramuka Gugus Depan SMAN 1 Sumedang dan akses menuju kantin sekolah." }
    ]
  },

  /* =========================================================================
     🏛️ KORIDOR TENGAH & BELAKANG (LANTAI 1, SERIES 6.x)
     ========================================================================= */
  {
    id: "6.1",
    name: "Titik 6.1 · Selasar Kantor R. Wakasek & Piket",
    code: "6.1",
    cat: "tengah",
    floor: 1,
    image: "assets/panos/6.1.jpg",
    yaw: 1.4,
    northYaw: 1.4,
    mapPos: { x: 49.2, y: 72.0, floor: 1 },
    links: [
      { to: "6.2", yaw: 1.4, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Maju ke Depan Graha Adinira (Titik 6.2)" },
      { to: "5.1", yaw: 2.8, pitch: 0.16, dir: "right", targetYaw: 2.3, label: "Menuju Koridor Tata Usaha (Titik 5.1)" },
      { to: "7.1", yaw: -0.9, pitch: 0.16, dir: "left", targetYaw: -1.4, label: "Menuju Koridor Ruang Guru (Titik 7.1)" },
      { to: "6", yaw: -2.0, pitch: 0.16, dir: "back", targetYaw: PI, label: "Keluar ke Halaman Depan (Titik 6)" }
    ],
    info: []
  },

  {
    id: "6.2",
    name: "Titik 6.2 · Selasar Depan Graha Adinira",
    code: "6.2",
    cat: "tengah",
    floor: 1,
    image: "assets/panos/6.2.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 49.4, y: 66.8, floor: 1 },
    links: [
      { to: "aula", yaw: PI, pitch: 0.12, dir: "forward", targetYaw: 0, label: "⭐ Masuk Graha Adinira (Aula)", special: true },
      { to: "5.2", yaw: -1.57, pitch: 0.16, dir: "right", targetYaw: 2.8, label: "Menuju Koridor Timur (Titik 5.2)" },
      { to: "7.1", yaw: 1.57, pitch: 0.16, dir: "left", targetYaw: -1.4, label: "Menuju Koridor Barat (Titik 7.1)" },
      { to: "6.1", yaw: 0, pitch: 0.16, dir: "back", targetYaw: -2.0, label: "Kembali ke Selasar Kantor (Titik 6.1)" }
    ],
    info: []
  },

  {
    id: "6.3",
    name: "Titik 6.3 · Koridor Depan Lab Fisika & Lapangan",
    code: "6.3",
    cat: "tengah",
    floor: 1,
    image: "assets/panos/6.3.jpg",
    yaw: -PI / 2,
    northYaw: -PI / 2,
    mapPos: { x: 34.3, y: 36.2, floor: 1 },
    links: [
      { to: "6.4", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 2.2, label: "Menuju Depan Ruang Arsip (Titik 6.4)" },
      { to: "7.6", yaw: PI, pitch: 0.16, dir: "back", targetYaw: PI, label: "Menuju Koridor Depan UKS/OSIS (Titik 7.6)" },
      { to: "lapai", yaw: 0.3, pitch: 0.14, dir: "right", targetYaw: 0, label: "⭐ Masuk ke Lapangan Upacara", special: true },
      { to: "masjid", yaw: -2.0, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Masjid Nurul Ilmi", special: true },
      { to: "labipa", yaw: -2.5, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Laboratorium Fisika/IPA", special: true }
    ],
    info: []
  },

  {
    id: "6.4",
    name: "Titik 6.4 · Koridor Tengah Depan Ruang Arsip",
    code: "6.4",
    cat: "tengah",
    floor: 1,
    image: "assets/panos/6.4.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 49.4, y: 36.3, floor: 1 },
    links: [
      { to: "6.5", yaw: PI / 2, pitch: 0.16, dir: "right", targetYaw: 1.57, label: "Menuju Koridor Lab Kimia (Titik 6.5)" },
      { to: "6.3", yaw: -PI / 2, pitch: 0.16, dir: "left", targetYaw: -0.9, label: "Menuju Koridor Lab Fisika (Titik 6.3)" },
      { to: "6.6", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Lanjut ke Belakang Masjid / Parkir (Titik 6.6)" },
      { to: "lapai", yaw: PI, pitch: 0.14, dir: "back", targetYaw: PI, label: "⭐ Masuk ke Lapangan Upacara", special: true }
    ],
    info: []
  },

  {
    id: "6.5",
    name: "Titik 6.5 · Koridor Depan Lab Kimia & Lapangan",
    code: "6.5",
    cat: "tengah",
    floor: 1,
    image: "assets/panos/6.5.jpg",
    yaw: PI / 2,
    northYaw: PI / 2,
    mapPos: { x: 61.9, y: 36.2, floor: 1 },
    links: [
      { to: "5.7", yaw: PI / 2, pitch: 0.16, dir: "forward", targetYaw: -2.6, label: "Menuju Ujung Timur (Titik 5.7)" },
      { to: "6.4", yaw: 0, pitch: 0.16, dir: "back", targetYaw: -0.9, label: "Menuju Depan Ruang Arsip (Titik 6.4)" },
      { to: "labipa", yaw: 0, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Laboratorium Kimia/IPA", special: true },
      { to: "lapai", yaw: -0.5, pitch: 0.14, dir: "right", targetYaw: 0, label: "⭐ Masuk ke Lapangan Upacara", special: true }
    ],
    info: []
  },

  {
    id: "6.6",
    name: "Titik 6.6 · Lorong Parkir Belakang & Masjid",
    code: "6.6",
    cat: "tengah",
    floor: 1,
    image: "assets/panos/6.6.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 50.2, y: 26.9, floor: 1 },
    links: [
      { to: "masjid", yaw: 0, pitch: 0.12, dir: "forward", targetYaw: 0, label: "⭐ Masuk ke Masjid Nurul Ilmi", special: true },
      { to: "7.8", yaw: -1.57, pitch: 0.16, dir: "left", targetYaw: PI, label: "Menuju Samping Masjid / Kelas 11-2 (Titik 7.8)" },
      { to: "6.4", yaw: PI, pitch: 0.16, dir: "back", targetYaw: 0.8, label: "Kembali ke Depan Ruang Arsip (Titik 6.4)" }
    ],
    info: [
      { icon: "🅿️", yaw: 0, pitch: -0.05, title: "Area Parkir Belakang", text: "Area parkir kendaraan roda dua sivitas akademika dan akses utara menuju Masjid Nurul Ilmi." }
    ]
  },

  /* =========================================================================
     🏫 KORIDOR BARAT (LANTAI 1, SERIES 7.x)
     ========================================================================= */
  {
    id: "7.1",
    name: "Titik 7.1 · Koridor Depan R. Guru & Tangga Barat",
    code: "7.1",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.1.jpg",
    yaw: PI / 2,
    northYaw: PI / 2,
    mapPos: { x: 30.2, y: 67.9, floor: 1 },
    links: [
      { to: "7.2", yaw: PI / 2, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Lanjut ke Depan Ruang BK (Titik 7.2)" },
      { to: "8.5", yaw: 1.05, pitch: 0.10, dir: "left", targetYaw: PI, label: "🪜 Naik Tangga ke Lantai 2 (Titik 8.5)", stair: true, isUp: true },
      { to: "6.1", yaw: PI, pitch: 0.16, dir: "right", targetYaw: 1.4, label: "Menuju Selasar Kantor Tengah (Titik 6.1)" },
      { to: "6.2", yaw: 2.36, pitch: 0.16, dir: "right", targetYaw: PI, label: "Menuju Depan Graha Adinira (Titik 6.2)" },
      { to: "labkom", yaw: 0, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Laboratorium Komputer", special: true },
      { to: "7", yaw: -1.4, pitch: 0.16, dir: "back", targetYaw: PI, label: "Keluar ke Halaman Depan Barat (Titik 7)" }
    ],
    info: [
      { icon: "👨‍🏫", yaw: PI / 2, pitch: 0, title: "Ruang Guru SMAN 1 Sumedang", text: "Ruang kerja terpadu para dewan guru untuk koordinasi, persiapan pembelajaran, dan pelayanan siswa." }
    ]
  },

  {
    id: "7.2",
    name: "Titik 7.2 · Koridor Depan Ruang BK & Kelas",
    code: "7.2",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.2.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 30.1, y: 64.0, floor: 1 },
    links: [
      { to: "7.3", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Lanjut ke Samping Graha Adinira (Titik 7.3)" },
      { to: "ruangbk", yaw: PI / 2, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk Ruang Bimbingan Konseling (BK)", special: true },
      { to: "kelas", yaw: 1.2, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Ruang Kelas Siswa", special: true },
      { to: "7.1", yaw: 0, pitch: 0.16, dir: "back", targetYaw: -2.8, label: "Kembali ke Depan R. Guru (Titik 7.1)" }
    ],
    info: []
  },

  {
    id: "7.3",
    name: "Titik 7.3 · Koridor Samping Graha Adinira Barat",
    code: "7.3",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.3.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 30.2, y: 55.4, floor: 1 },
    links: [
      { to: "7.4", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Menuju Sudut Lapangan Upacara (Titik 7.4)" },
      { to: "aula", yaw: -PI / 2, pitch: 0.12, dir: "right", targetYaw: 0, label: "⭐ Masuk Graha Adinira (Aula)", special: true },
      { to: "7.2", yaw: 0, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Depan Ruang BK (Titik 7.2)" }
    ],
    info: []
  },

  {
    id: "7.4",
    name: "Titik 7.4 · Koridor Sudut Barat Daya Lapangan",
    code: "7.4",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.4.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 30.2, y: 49.3, floor: 1 },
    links: [
      { to: "7.5", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Lanjut Menyusuri Lapangan (Titik 7.5)" },
      { to: "lapai", yaw: -PI / 2, pitch: 0.14, dir: "right", targetYaw: 0, label: "⭐ Masuk ke Lapangan Upacara", special: true },
      { to: "7.3", yaw: 0, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Samping Aula (Titik 7.3)" }
    ],
    info: []
  },

  {
    id: "7.5",
    name: "Titik 7.5 · Koridor Samping Lapangan Barat",
    code: "7.5",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.5.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 30.1, y: 43.5, floor: 1 },
    links: [
      { to: "7.6", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Menuju Depan R-UKS & R. OSIS (Titik 7.6)" },
      { to: "lapai", yaw: -PI / 2, pitch: 0.14, dir: "right", targetYaw: 0, label: "⭐ Masuk ke Lapangan Upacara", special: true },
      { to: "7.4", yaw: 0, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Sudut Lapangan (Titik 7.4)" }
    ],
    info: []
  },

  {
    id: "7.6",
    name: "Titik 7.6 · Koridor Depan R. UKS & R. OSIS",
    code: "7.6",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.6.jpg",
    yaw: PI,
    northYaw: PI,
    mapPos: { x: 30.2, y: 36.2, floor: 1 },
    links: [
      { to: "7.7", yaw: PI, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Lanjut ke Depan Kelas 11-1 (Titik 7.7)" },
      { to: "6.3", yaw: -PI / 2, pitch: 0.16, dir: "right", targetYaw: -0.9, label: "Menuju Koridor Lab Fisika (Titik 6.3)" },
      { to: "7.5", yaw: 0, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Samping Lapangan (Titik 7.5)" }
    ],
    info: []
  },

  {
    id: "7.7",
    name: "Titik 7.7 · Koridor Depan Kelas 11-1 & 11-2",
    code: "7.7",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.7.jpg",
    yaw: PI / 2,
    northYaw: PI / 2,
    mapPos: { x: 30.3, y: 31.5, floor: 1 },
    links: [
      { to: "7.8", yaw: PI / 2, pitch: 0.16, dir: "forward", targetYaw: 1.57, label: "Lanjut ke Samping Masjid (Titik 7.8)" },
      { to: "kelas", yaw: -PI / 2, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Ruang Kelas Siswa", special: true },
      { to: "7.6", yaw: -PI / 2, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Depan UKS/OSIS (Titik 7.6)" }
    ],
    info: []
  },

  {
    id: "7.8",
    name: "Titik 7.8 · Koridor Samping Masjid & Kelas 11-2",
    code: "7.8",
    cat: "barat",
    floor: 1,
    image: "assets/panos/7.8.jpg",
    yaw: 0,
    northYaw: -PI / 2,
    mapPos: { x: 30.2, y: 26.8, floor: 1 },
    links: [
      { to: "masjid", yaw: 0.2, pitch: 0.12, dir: "forward", targetYaw: 0, label: "⭐ Masuk ke Masjid Nurul Ilmi", special: true },
      { to: "6.6", yaw: 0, pitch: 0.16, dir: "right", targetYaw: 0, label: "Menuju Lorong Parkir Belakang (Titik 6.6)" },
      { to: "7.7", yaw: PI / 2, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Depan Ruang 11-1 (Titik 7.7)" }
    ],
    info: []
  },

  /* =========================================================================
     🏢 LANTAI 2 (KORIDOR & BALKON ATAS, SERIES 8.x)
     ========================================================================= */
  {
    id: "8.1",
    name: "Titik 8.1 · Bordes & Puncak Tangga Timur Lt 2",
    code: "8.1",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.1.jpg",
    yaw: -0.6,
    northYaw: -0.6,
    mapPos: { x: 74.3, y: 70.8, floor: 2 },
    links: [
      { to: "5.3", yaw: 0.75, pitch: 0.10, dir: "back", targetYaw: 2.4, label: "🪜 Turun Tangga ke Lantai 1 (Titik 5.3)", stair: true, isUp: false },
      { to: "8.14", yaw: -0.6, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Menuju Koridor Kelas Timur (Titik 8.14)" },
      { to: "8.2", yaw: 2.5, pitch: 0.16, dir: "left", targetYaw: 1.57, label: "Menuju Balkon Depan Atas TU (Titik 8.2)" }
    ],
    info: []
  },

  {
    id: "8.2",
    name: "Titik 8.2 · Koridor Balkon Depan Atas Ruang TU",
    code: "8.2",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.2.jpg",
    yaw: 0,
    northYaw: PI / 2,
    mapPos: { x: 67.2, y: 73.1, floor: 2 },
    links: [
      { to: "8.1", yaw: PI, pitch: 0.16, dir: "right", targetYaw: -0.6, label: "Kembali ke Tangga Timur Lt 2 (Titik 8.1)" },
      { to: "8.3", yaw: 0, pitch: 0.16, dir: "left", targetYaw: 1.25, label: "Menuju Balkon Depan Tengah Lt 2 (Titik 8.3)" }
    ],
    info: []
  },

  {
    id: "8.3",
    name: "Titik 8.3 · Balkon Depan Tengah Lantai 2",
    code: "8.3",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.3.jpg",
    yaw: 0,
    northYaw: 2.8,
    mapPos: { x: 50.0, y: 73.0, floor: 2 },
    links: [
      { to: "8.2", yaw: -1.9, pitch: 0.16, dir: "right", targetYaw: -1.57, label: "Menuju Sisi Timur Lantai 2 (Titik 8.2)" },
      { to: "8.4", yaw: 1.25, pitch: 0.16, dir: "left", targetYaw: 0, label: "Menuju Sisi Barat Lantai 2 (Titik 8.4)" }
    ],
    info: []
  },

  {
    id: "8.4",
    name: "Titik 8.4 · Koridor Balkon Depan Atas Ruang Guru",
    code: "8.4",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.4.jpg",
    yaw: -PI / 2,
    northYaw: PI,
    mapPos: { x: 30.2, y: 73.2, floor: 2 },
    links: [
      { to: "8.5", yaw: PI / 2, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Menuju Tangga Barat Lantai 2 (Titik 8.5)" },
      { to: "8.3", yaw: -PI / 2, pitch: 0.16, dir: "right", targetYaw: -1.9, label: "Kembali ke Balkon Tengah (Titik 8.3)" }
    ],
    info: []
  },

  {
    id: "8.5",
    name: "Titik 8.5 · Bordes & Puncak Tangga Barat Lt 2",
    code: "8.5",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.5.jpg",
    yaw: PI / 2,
    northYaw: PI / 2,
    mapPos: { x: 25.1, y: 69.8, floor: 2 },
    links: [
      { to: "7.1", yaw: 0.75, pitch: 0.10, dir: "back", targetYaw: -1.4, label: "🪜 Turun Tangga ke Lantai 1 (Titik 7.1)", stair: true, isUp: false },
      { to: "8.6", yaw: PI / 2, pitch: 0.16, dir: "forward", targetYaw: PI, label: "Lanjut ke Koridor Samping Aula Lt 2 (Titik 8.6)" },
      { to: "ruangbk", yaw: -2.4, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk Ruang BK (Lantai 2)", special: true },
      { to: "8.4", yaw: -PI / 2, pitch: 0.16, dir: "right", targetYaw: -1.57, label: "Kembali ke Balkon Depan Barat (Titik 8.4)" }
    ],
    info: []
  },

  {
    id: "8.6",
    name: "Titik 8.6 · Koridor Samping Aula Lantai 2 Barat",
    code: "8.6",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.6.jpg",
    yaw: PI / 2,
    northYaw: PI / 2,
    mapPos: { x: 29.8, y: 55.4, floor: 2 },
    links: [
      { to: "8.7", yaw: PI / 2, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Menuju Balkon Lapangan Sisi Barat (Titik 8.7)" },
      { to: "kelas", yaw: -1.57, pitch: 0.12, dir: "left", targetYaw: 0, label: "⭐ Masuk ke Ruang Kelas Siswa", special: true },
      { to: "8.5", yaw: -PI / 2, pitch: 0.16, dir: "back", targetYaw: -0.9, label: "Kembali ke Tangga Barat Lt 2 (Titik 8.5)" }
    ],
    info: []
  },

  {
    id: "8.7",
    name: "Titik 8.7 · Balkon Lapangan Sisi Barat (Lt 2)",
    code: "8.7",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.7.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 29.8, y: 47.7, floor: 2 },
    links: [
      { to: "8.8", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Lanjut Menyusuri Balkon Barat (Titik 8.8)" },
      { to: "8.6", yaw: PI, pitch: 0.16, dir: "back", targetYaw: 0, label: "Kembali ke Samping Aula Lt 2 (Titik 8.6)" }
    ],
    info: []
  },

  {
    id: "8.8",
    name: "Titik 8.8 · Balkon Barat Depan Kelas 11-3",
    code: "8.8",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.8.jpg",
    yaw: 0,
    northYaw: 0,
    mapPos: { x: 29.8, y: 41.5, floor: 2 },
    links: [
      { to: "8.9", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 1.57, label: "Menuju Sudut Barat Atas (Titik 8.9)" },
      { to: "8.7", yaw: PI, pitch: 0.16, dir: "back", targetYaw: PI, label: "Kembali ke Balkon Barat (Titik 8.7)" }
    ],
    info: []
  },

  {
    id: "8.9",
    name: "Titik 8.9 · Sudut Balkon Barat Laut Lantai 2",
    code: "8.9",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.9.jpg",
    yaw: 1.57,
    northYaw: 0,
    mapPos: { x: 30.0, y: 35.8, floor: 2 },
    links: [
      { to: "8.11", yaw: 1.57, pitch: 0.16, dir: "right", targetYaw: 0.3, label: "Menuju Koridor Balkon Tengah Atas (Titik 8.11)" },
      { to: "8.10", yaw: -1.57, pitch: 0.16, dir: "left", targetYaw: 0, label: "Menuju Koridor Kelas 11-4 & 11-5 (Titik 8.10)" },
      { to: "8.8", yaw: PI, pitch: 0.16, dir: "back", targetYaw: PI, label: "Kembali ke Balkon Lapangan (Titik 8.8)" }
    ],
    info: []
  },

  {
    id: "8.10",
    name: "Titik 8.10 · Koridor Ruang Kelas 11-4 & 11-5",
    code: "8.10",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.10.jpg",
    yaw: -PI / 2,
    northYaw: PI,
    mapPos: { x: 19.3, y: 35.8, floor: 2 },
    links: [
      { to: "8.9", yaw: -PI / 2, pitch: 0.16, dir: "back", targetYaw: 1.57, label: "Kembali ke Sudut Koridor Barat Atas (Titik 8.9)" }
    ],
    info: []
  },

  {
    id: "8.11",
    name: "Titik 8.11 · Balkon Tengah Atas Menghadap Lapangan",
    code: "8.11",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.11.jpg",
    yaw: -PI / 2,
    northYaw: -PI / 2,
    mapPos: { x: 48.9, y: 35.8, floor: 2 },
    links: [
      { to: "8.9", yaw: PI, pitch: 0.16, dir: "left", targetYaw: PI, label: "Menuju Sisi Barat Lantai 2 (Titik 8.9)" },
      { to: "8.12", yaw: 0, pitch: 0.16, dir: "right", targetYaw: 0, label: "Menuju Sisi Timur Lantai 2 (Titik 8.12)" }
    ],
    info: []
  },

  {
    id: "8.12",
    name: "Titik 8.12 · Sudut Balkon Timur Laut Lantai 2",
    code: "8.12",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.12.jpg",
    yaw: 0,
    northYaw: PI,
    mapPos: { x: 67.2, y: 35.8, floor: 2 },
    links: [
      { to: "8.13", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Menuju Koridor Kelas 10-5 s/d 10-7 (Titik 8.13)" },
      { to: "8.11", yaw: PI / 2, pitch: 0.16, dir: "left", targetYaw: 0.3, label: "Kembali ke Balkon Tengah Atas (Titik 8.11)" },
      { to: "labipa", yaw: 1.57, pitch: 0.12, dir: "right", targetYaw: 0, label: "⭐ Akses Laboratorium IPA", special: true }
    ],
    info: []
  },

  {
    id: "8.13",
    name: "Titik 8.13 · Koridor Kelas 10-5 s/d 10-7",
    code: "8.13",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/8.13.jpg",
    yaw: 0,
    northYaw: PI,
    mapPos: { x: 67.2, y: 45.1, floor: 2 },
    links: [
      { to: "8.14", yaw: 0, pitch: 0.16, dir: "forward", targetYaw: 0, label: "Lanjut ke Depan Ruang 10-8 s/d 10-10 (Titik 8.14)" },
      { to: "5.6", yaw: 1.3, pitch: 0.10, dir: "left", targetYaw: 0, label: "🪜 Turun Tangga ke Lantai 1 (Titik 5.6)", stair: true, isUp: false },
      { to: "kelas", yaw: -1.57, pitch: 0.12, dir: "right", targetYaw: 0, label: "⭐ Masuk ke Ruang Kelas Siswa", special: true },
      { to: "8.12", yaw: PI, pitch: 0.16, dir: "back", targetYaw: -1.57, label: "Kembali ke Sudut Timur Atas (Titik 8.12)" }
    ],
    info: []
  },

  {
    id: "8.14",
    name: "Titik 8.14 · Koridor Ruang Kelas 10-8 s/d 10-10",
    code: "8.14",
    cat: "lt2",
    floor: 2,
    image: "assets/panos/9.10.jpg",
    yaw: PI / 2,
    northYaw: PI / 2,
    mapPos: { x: 67.2, y: 55.4, floor: 2 },
    links: [
      { to: "8.1", yaw: -PI / 2, pitch: 0.16, dir: "forward", targetYaw: 0.75, label: "Menuju Tangga Timur Lantai 2 (Titik 8.1)" },
      { to: "8.13", yaw: PI / 2, pitch: 0.16, dir: "back", targetYaw: PI, label: "Kembali ke Depan Ruang 10-7 (Titik 8.13)" }
    ],
    info: []
  }
];
