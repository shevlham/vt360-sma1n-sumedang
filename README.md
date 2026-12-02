# Virtual Tour 360° SMAN 1 Sumedang

Web tur virtual 360° berbasis [Marzipano](https://www.marzipano.net/), tanpa build step.

## Struktur

```
tour-360-sman1sumedang/
├─ index.html              # kerangka halaman
├─ assets/
│  ├─ css/style.css        # tampilan
│  ├─ js/
│  │  ├─ data.js           # EDIT DI SINI: daftar ruangan, panah, titik info
│  │  └─ app.js            # mesin tour (jarang perlu diubah)
│  ├─ panos/               # foto 360 (equirectangular 2:1)
│  └─ img/                 # logo, favicon, gambar lain
├─ .github/workflows/pages.yml   # auto-deploy ke GitHub Pages
├─ .nojekyll
├─ .gitignore
└─ package.json
```

## Menjalankan lokal

Harus lewat server lokal, bukan dobel-klik file.

```bash
npm run dev
# buka http://localhost:5173
```

Alternatif: ekstensi Live Server di VS Code.

## Menambah ruangan

1. Simpan foto di `assets/panos/nama.jpg`.
2. Tambah objek baru di `SCENES` pada `assets/js/data.js`.
3. Hubungkan dari ruangan lain lewat `links` (`dir`: forward, back, left, right).
4. Tahan **SHIFT** + klik di panorama untuk membaca `yaw` dan `pitch` posisi panah.

Kalau foto belum ada, tour memakai panorama placeholder otomatis.

## Deploy ke GitHub Pages

1. Push ke branch `main`.
2. Di repo: Settings → Pages → Source: **GitHub Actions**.
3. Workflow `pages.yml` akan mempublikasikan situsnya.
