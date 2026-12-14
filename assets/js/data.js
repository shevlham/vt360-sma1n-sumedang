/* =========================================================================
   KONFIGURASI VIRTUAL TOUR 360° SMAN 1 SUMEDANG
   -------------------------------------------------------------------------
   Kalibrasi arah (dikerjakan ulang):
   - northDeg  : yaw (derajat) di foto 360 yang menghadap ke "ATAS denah".
                 Ditentukan dari analisis tiap foto (arah koridor, lapangan,
                 gerbang, mihrab masjid) dicocokkan dengan denah mapping kamera.
   - pos       : koordinat titik kamera di denah mapping (px).
   - Arah panah navigasi DIHITUNG OTOMATIS dari denah:
         yaw_panah = northDeg + bearing(pos_asal -> pos_tujuan)
     jadi panah selalu mengarah ke titik tujuan yang sebenarnya.
   - MAP_NORTH_DEG : arah kompas asli (utara sejati) dari "atas denah",
                 dihitung dari GPS EXIF Insta360 X4 + verifikasi arah kiblat
                 di foto Masjid (mihrab ≈ 295°).
   ========================================================================= */

const PI = Math.PI;
const MAP_NORTH_DEG = 274; // "atas denah" menghadap ±274° (Barat) secara kompas

const CATS = {
  "spesial": {
    "name": "⭐ Ruang Spesial",
    "icon": "⭐",
    "desc": "Fasilitas unggulan & ruangan khusus interior"
  },
  "depan": {
    "name": "Gerbang & Depan (Lt 1)",
    "icon": "🏫",
    "desc": "Jalan utama, gerbang masuk, dan halaman depan sekolah"
  },
  "timur": {
    "name": "Koridor Timur (Lt 1)",
    "icon": "🧭",
    "desc": "Selasar TU, Multimedia, Perpustakaan, dan Kantin"
  },
  "tengah": {
    "name": "Koridor Tengah & Belakang (Lt 1)",
    "icon": "🏛️",
    "desc": "Selasar lobi, depan Graha Adinira, dan akses Masjid"
  },
  "barat": {
    "name": "Koridor Barat (Lt 1)",
    "icon": "🏫",
    "desc": "Selasar Ruang Guru, BK, UKS, OSIS, dan kelas sisi barat"
  },
  "lt2": {
    "name": "Lantai 2",
    "icon": "🏢",
    "desc": "Koridor, ruang kelas lantai atas, dan balkon lapangan"
  }
};

const WAYPOINTS = {"TANGGA_E1": [676, 830], "TANGGA_W": [135, 818], "TANGGA_N": [700, 600]};

const SCENES = [
 {
  "id": "masjid",
  "name": "Masjid Nurul Ilmi",
  "code": "Masjid",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/MASJID.jpg",
  "mapPos": {
   "x": 41,
   "y": 28,
   "floor": 1,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": -5,
  "pos": [
   380,
   348
  ],
  "links": [
   {
    "to": "6.6",
    "label": "Lorong Parkir Belakang & Masjid (6.6)",
    "yawDeg": 200
   },
   {
    "to": "7.8",
    "label": "Koridor Samping Masjid & Kelas 11-2 (7.8)",
    "yawDeg": 240
   }
  ],
  "info": [
   {
    "icon": "🕌",
    "title": "Masjid Nurul Ilmi SMAN 1 Sumedang",
    "text": "Pusat kegiatan ibadah, kajian keislaman, shalat berjamaah, dan pembinaan karakter religius seluruh sivitas akademika SMAN 1 Sumedang.",
    "bearing": 21,
    "pitch": -0.08
   },
   {
    "icon": "📖",
    "title": "Fasilitas Ibadah",
    "text": "Dilengkapi karpet saf yang bersih, mimbar kayu berukir, sistem audio mumpuni, serta tempat wudhu terpisah putra dan putri.",
    "bearing": 110,
    "pitch": 0
   }
  ]
 },
 {
  "id": "labkom",
  "name": "Laboratorium Komputer",
  "code": "Lab Kom",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/LAB_KOMPUTER.jpg",
  "mapPos": {
   "x": 14,
   "y": 77,
   "floor": 1,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": 120,
  "pos": [
   135,
   930
  ],
  "links": [
   {
    "to": "7",
    "label": "Halaman Depan Barat (R. Guru & Lab) (7)",
    "yawDeg": -150
   }
  ],
  "info": [
   {
    "icon": "💻",
    "title": "Laboratorium Komputer Modern",
    "text": "Pusat pembelajaran Informatika, Asesmen Nasional Berbasis Komputer (ANBK), ujian daring, dan riset digital peserta didik.",
    "bearing": 0,
    "pitch": -0.05
   },
   {
    "icon": "⚡",
    "title": "Fasilitas Komputer",
    "text": "Dilengkapi puluhan PC All-in-One modern, pendingin ruangan (AC), proyektor, dan koneksi internet serat optik berkecepatan tinggi.",
    "bearing": 90,
    "pitch": 0.05
   }
  ]
 },
 {
  "id": "labipa",
  "name": "Laboratorium IPA & Sains",
  "code": "Lab IPA",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/labkelas.jpg",
  "mapPos": {
   "x": 41,
   "y": 36.2,
   "floor": 1,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": 40,
  "pos": [
   530,
   417
  ],
  "exitDoorDeg": -140,
  "links": [],
  "info": [
   {
    "icon": "🔬",
    "title": "Laboratorium IPA Terpadu",
    "text": "Laboratorium untuk praktikum Fisika, Kimia, dan Biologi dengan meja peraga ergonomis, layar monitor, dan alat peraga sains mutakhir.",
    "bearing": 0,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "kelas",
  "name": "Ruang Kelas Siswa",
  "code": "Kelas",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/kelas.jpg",
  "mapPos": {
   "x": 73,
   "y": 63,
   "floor": 1,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": -55,
  "pos": [
   225,
   418
  ],
  "exitDoorDeg": 35,
  "links": [],
  "info": [
   {
    "icon": "📚",
    "title": "Ruang Kelas Modern",
    "text": "Ruang belajar representatif dilengkapi papan tulis ganda, proyektor LCD, pendingin ruangan, ventilasi alami yang sejuk, dan meja kursi ergonomis.",
    "bearing": 0,
    "pitch": -0.08
   }
  ]
 },
 {
  "id": "ruangbk",
  "name": "Ruang Bimbingan Konseling (BK)",
  "code": "Ruang BK",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/RUANG BK.jpg",
  "mapPos": {
   "x": 18.5,
   "y": 65,
   "floor": 2,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": 105,
  "pos": [
   167,
   780
  ],
  "exitDoorDeg": -137,
  "links": [],
  "info": [
   {
    "icon": "🤝",
    "title": "Ruang Bimbingan & Konseling",
    "text": "Tempat bimbingan karir, konsultasi akademik, dan layanan konseling psikologis bagi seluruh peserta didik dengan suasana nyaman dan privat.",
    "bearing": 0,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "aula",
  "name": "Graha Adinira (Aula Serbaguna)",
  "code": "Aula",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/AULA.jpg",
  "mapPos": {
   "x": 49.1,
   "y": 56,
   "floor": 1,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": -20,
  "pos": [
   454,
   680
  ],
  "links": [
   {
    "to": "6.2",
    "label": "Selasar Depan Graha Adinira (6.2)",
    "yawDeg": 160
   },
   {
    "to": "5.4",
    "label": "Koridor Samping Graha Adinira Timur (5.4)"
   },
   {
    "to": "7.3",
    "label": "Koridor Samping Graha Adinira Barat (7.3)"
   }
  ],
  "info": [
   {
    "icon": "🏛️",
    "title": "Graha Adinira SMAN 1 Sumedang",
    "text": "Gedung serbaguna megah tempat berlangsungnya kegiatan wisuda, seminar, pentas seni, perlombaan olahraga indoor, dan pertemuan resmi.",
    "bearing": 0,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "lapai",
  "name": "Lapangan Upacara & Olahraga",
  "code": "Lapai",
  "cat": "spesial",
  "floor": 1,
  "image": "assets/panos/lapai.jpg",
  "mapPos": {
   "x": 49.3,
   "y": 40.4,
   "floor": 1,
   "isSpecial": true
  },
  "isSpecial": true,
  "northDeg": 50,
  "pos": [
   456,
   491
  ],
  "links": [
   {
    "to": "5.5",
    "label": "Koridor Samping Lapangan Timur (5.5)"
   },
   {
    "to": "7.5",
    "label": "Koridor Samping Lapangan Barat (7.5)"
   }
  ],
  "info": [
   {
    "icon": "⚽",
    "title": "Lapangan Utama Sekolah",
    "text": "Pusat upacara bendera hari Senin, peringatan hari nasional, serta sarana olahraga bola basket, voli, dan futsal.",
    "bearing": 0,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "1",
  "name": "Titik 1 · Jalan Raya Luar Gerbang",
  "code": "1",
  "cat": "depan",
  "floor": 1,
  "image": "assets/panos/1.jpg",
  "mapPos": {
   "x": 45.1,
   "y": 94,
   "floor": 1
  },
  "northDeg": 10,
  "pos": [
   418,
   1142
  ],
  "links": [
   {
    "to": "2",
    "label": "Pintu Gerbang Luar (2)"
   }
  ],
  "info": [
   {
    "icon": "ℹ️",
    "title": "Jalan Luar SMAN 1 Sumedang",
    "text": "Akses jalan protokol menuju gerbang utama SMAN 1 Sumedang. Arahkan pandangan ke depan untuk masuk.",
    "bearing": 0,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "2",
  "name": "Titik 2 · Pintu Gerbang Luar",
  "code": "2",
  "cat": "depan",
  "floor": 1,
  "image": "assets/panos/2.jpg",
  "mapPos": {
   "x": 66.1,
   "y": 94.5,
   "floor": 1
  },
  "northDeg": 0,
  "pos": [
   607,
   1147
  ],
  "links": [
   {
    "to": "1",
    "label": "Jalan Raya Luar Gerbang (1)"
   },
   {
    "to": "4",
    "label": "Halaman Depan & Pos Satpam (4)"
   }
  ],
    "info": [
   {
    "icon": "🏫",
    "title": "Gerbang Utama",
    "text": "Pintu gerbang kehormatan SMAN 1 Sumedang.",
    "bearing": 0,
    "pitch": -0.05
   }
  ],
 },
 {
  "id": "4",
  "name": "Titik 4 · Halaman Depan & Pos Satpam",
  "code": "4",
  "cat": "depan",
  "floor": 1,
  "image": "assets/panos/4.jpg",
  "mapPos": {
   "x": 66.1,
   "y": 82.9,
   "floor": 1
  },
  "northDeg": 160,
  "pos": [
   608,
   1007
  ],
  "links": [
   {
    "to": "3",
    "label": "Gerbang Utama Sekolah (3)"
   },
   {
    "to": "5",
    "label": "Halaman Depan Timur (Koperasi & TU) (5)",
    "yawDeg": 170
   },
   {
    "to": "6",
    "label": "Halaman Depan Tengah (Lobi Utama) (6)",
    "yawDeg": 130
   }, 
   {
    "to": "7",
    "label": "Halaman Depan Barat (7)",
    "yawDeg": 110
   }
  ],
  "info": [
   {
    "icon": "👮",
    "title": "Pos Pengamanan & Satpam",
    "text": "Pos keamanan 24 jam untuk melayani tamu dan menjaga ketertiban lingkungan sekolah.",
    "bearing": 90,
    "pitch": 0.05
   }
  ]
 },
 {
  "id": "5",
  "name": "Titik 5 · Halaman Depan Timur (Koperasi & TU)",
  "code": "5",
  "cat": "depan",
  "floor": 1,
  "image": "assets/panos/5.jpg",
  "mapPos": {
   "x": 66.1,
   "y": 76.9,
   "floor": 1
  },
  "northDeg": -20,
  "pos": [
   608,
   933
  ],
  "links": [
   {
    "to": "4",
    "label": "Halaman Depan & Pos Satpam (4)"
   },
   {
    "to": "6",
    "label": "Halaman Depan Tengah (Lobi Utama) (6)"
   },
   {
    "to": "5.1",
    "label": "Koridor Depan R. TU & R. Kepsek (5.1)",
    "yawDeg": 340
   }
  ],
  "info": []
 },
 {
  "id": "6",
  "name": "Titik 6 · Halaman Depan Tengah (Lobi Utama)",
  "code": "6",
  "cat": "depan",
  "floor": 1,
  "image": "assets/panos/6.jpg",
  "mapPos": {
   "x": 49.5,
   "y": 77.2,
   "floor": 1
  },
  "northDeg": -3,
  "pos": [
   458,
   938
  ],
  "links": [
   {
    "to": "4",
    "label": "Halaman Depan & Pos Satpam (4)",
    "yawDeg": 135,
    "pitch": -0.1
   },
   {
    "to": "5",
    "label": "Halaman Depan Timur (Koperasi & TU) (5)"
   },
   {
    "to": "7",
    "label": "Halaman Depan Barat (R. Guru & Lab) (7)"
   },
   {
    "to": "6.1",
    "label": "Selasar Kantor R. Wakasek & Piket (6.1)"
   }
  ],
  "info": [
   {
    "icon": "🏫",
    "title": "Gedung Utama SMAN 1 Sumedang",
    "text": "Gedung pusat administrasi pimpinan, Ruang Kepala Sekolah, dan pusat layanan terpadu.",
    "bearing": -2,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "7",
  "name": "Titik 7 · Halaman Depan Barat (R. Guru & Lab)",
  "code": "7",
  "cat": "depan",
  "floor": 1,
  "image": "assets/panos/7.jpg",
  "mapPos": {
   "x": 30.3,
   "y": 77.4,
   "floor": 1
  },
  "northDeg": 0,
  "pos": [
   284,
   941
  ],
  "links": [
   {
    "to": "6",
    "label": "Halaman Depan Tengah (Lobi Utama) (6)"
   },
   {
    "to": "7.1",
    "label": "Koridor Depan R. Guru & Tangga Barat (7.1)"
   },
   {
    "to": "labkom",
    "label": "⭐ Masuk Laboratorium Komputer (Lab Kom)",
    "special": true,
    "pitch": -0.4
   }
  ],
  "info": []
 },
 {
  "id": "5.1",
  "name": "Titik 5.1 · Koridor Depan R. TU & R. Kepsek",
  "code": "5.1",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.1.jpg",
  "mapPos": {
   "x": 67,
   "y": 73.1,
   "floor": 1
  },
  "northDeg": 120,
  "pos": [
   616,
   887
  ],
  "links": [
   {
    "to": "5",
    "label": "Halaman Depan Timur (Koperasi & TU) (5)",
    "yawDeg": 300
   },
   {
    "to": "5.2",
    "label": "Koridor Depan R. Meeting & Multimedia (5.2)",
    "yawDeg": 125 
   },
   {
    "to": "6.1",
    "label": "Selasar Kantor R. Wakasek & Piket (6.1)"
   }
  ],
  "info": []
 },
 {
  "id": "5.2",
  "name": "Titik 5.2 · Koridor Depan R. Meeting & Multimedia",
  "code": "5.2",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.2.jpg",
  "mapPos": {
   "x": 67.1,
   "y": 68.7,
   "floor": 1
  },
  "northDeg": 170,
  "pos": [
   617,
   834
  ],
  "links": [
   {
    "to": "5.1",
    "label": "Koridor Depan R. TU & R. Kepsek (5.1)",
    "yawDeg": 0
   },
   {
    "to": "5.3",
    "label": "Koridor Tangga Timur & Ruang 12-8 (5.3)",
    "yawDeg": 227
   },
   {
    "to": "6.2",
    "label": "Selasar Depan Graha Adinira (6.2)",
    "yawDeg": 102
   }
  ],
  "info": []
 },
 {
  "id": "5.3",
  "name": "Titik 5.3 · Koridor Tangga Timur & Ruang 12-8",
  "code": "5.3",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.3.jpg",
  "mapPos": {
   "x": 71,
   "y": 66.3,
   "floor": 1
  },
  "northDeg": -78,
  "pos": [
   653,
   806
  ],
  "links": [
   {
    "to": "5.2",
    "label": "Koridor Depan R. Meeting & Multimedia (5.2)",
    "yawDeg": -165,
    "pitch": 0.3
   },
   {
    "to": "5.4",
    "label": "Koridor Samping Graha Adinira Timur (5.4)",
    "yawDeg": -45
   },
   {
    "to": "8.1",
    "label": "🪜 Naik ke Lantai 2 (8.1)",
    "stair": true,
    "isUp": true,
    "via": "TANGGA_E1",
    "yawDeg": -20
   }
  ],
  "info": [
  {
    "icon": "🚽",
    "title": "Toilet",
    "text": "Fasilitas sanitasi yang bersih dan nyaman, dilengkapi dengan area toilet pria dan wanita untuk menunjang kebutuhan seluruh warga sekolah.",
    "bearing": 110,
    "pitch": 0
   }
  ]
 },
 {
  "id": "5.4",
  "name": "Titik 5.4 · Koridor Samping Graha Adinira Timur",
  "code": "5.4",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.4.jpg",
  "mapPos": {
   "x": 67.2,
   "y": 59.7,
   "floor": 1
  },
  "northDeg": -60,
  "pos": [
   618,
   725
  ],
  "links": [
   {
    "to": "5.3",
    "label": "Koridor Tangga Timur & Ruang 12-8 (5.3)",
    "yawDeg": 120
   },
   {
    "to": "5.5",
    "label": "Koridor Samping Lapangan Timur (5.5)"
   },
   {
    "to": "aula",
    "label": "⭐ Masuk Graha Adinira (Aula Serbaguna) (Aula)",
    "special": true,
    "yawDeg": 235,
    "pitch": -0.1
   }
  ],
  "info": []
 },
 {
  "id": "5.5",
  "name": "Titik 5.5 · Koridor Samping Lapangan Timur",
  "code": "5.5",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.5.jpg",
  "mapPos": {
   "x": 67,
   "y": 43.5,
   "floor": 1
  },
  "northDeg": 165,
  "pos": [
   616,
   529
  ],
  "links": [
   {
    "to": "5.4",
    "label": "Koridor Samping Graha Adinira Timur (5.4)",
    "yawDeg": -5
   },
   {
    "to": "5.6",
    "label": "Koridor Depan Perpustakaan (5.6)",
    "yawDeg": 175
   },
   {
    "to": "lapai",
    "label": "⭐ Masuk Lapangan Upacara & Olahraga",
    "special": true
   }
  ],
  "info": []
 },
 {
  "id": "5.6",
  "name": "Titik 5.6 · Koridor Depan Perpustakaan",
  "code": "5.6",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.6.jpg",
  "mapPos": {
   "x": 67,
   "y": 38.3,
   "floor": 1
  },
  "northDeg": -150,
  "pos": [
   616,
   465
  ],
  "links": [
   {
    "to": "5.5",
    "label": "Koridor Samping Lapangan Timur (5.5)",
    "yawDeg": 32
   },
   {
    "to": "5.7",
    "label": "Koridor Ujung Timur Lantai 1 (5.7)"
   },
   {
    "to": "6.5",
    "label": "Koridor Depan Lab Kimia & Lapangan (6.5)"
   }
  ],
  "info": [
   {
    "icon": "📒",
    "title": "Perpustakaan Sekolah",
    "text": "Perpustakaan SMAN 1 Sumedang dengan koleksi buku pelajaran, fiksi, jurnal ilmiah, dan ruang baca nyaman.",
    "bearing": 12,
    "pitch": 0
   }
  ]
 },
 {
  "id": "5.7",
  "name": "Titik 5.7 · Koridor Ujung Timur Lantai 1",
  "code": "5.7",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.7.jpg",
  "mapPos": {
   "x": 67.1,
   "y": 28.1,
   "floor": 1
  },
  "northDeg": -85,
  "pos": [
   617,
   341
  ],
  "links": [
   {
    "to": "5.6",
    "label": "Koridor Depan Perpustakaan (5.6)",
     "yawDeg": 100
   },
   {
    "to": "5.8",
    "label": "Selasar Samping R. Ambalan & WC Putra (5.8)",
    "yawDeg": 16
   },
   {
    "to": "6.6",
    "label": "Lorong Parkir Belakang & Masjid (6.6)"
   },
    {
    "to": "8.12",
    "label": "🪜 Naik ke Lantai 2 (8.12)",
    "stair": true,
    "isUp": true,
    "via": "TANGGA_E1",
    "yawDeg": 128
   }
  ],
  "info": []
 },
 {
  "id": "5.8",
  "name": "Titik 5.8 · Selasar Samping R. Ambalan & WC Putra",
  "code": "5.8",
  "cat": "timur",
  "floor": 1,
  "image": "assets/panos/5.8.jpg",
  "mapPos": {
   "x": 88.7,
   "y": 27.4,
   "floor": 1
  },
  "northDeg": -10,
  "pos": [
   812,
   333
  ],
  "links": [
   {
    "to": "5.7",
    "label": "Koridor Ujung Timur Lantai 1 (5.7)",
    "yawDeg": -90
    
   }
  ],
  "info": [
   {
    "icon": "🏕️",
    "title": "Ruang Ambalan Pramuka",
    "text": "Area markas kegiatan Pramuka Gugus Depan SMAN 1 Sumedang.",
    "bearing": 92,
    "pitch": -0.05
   },
    {
    "icon": "🍽️",
    "title": "Kantin",
    "text": "akses menuju kantin sekolah.",
    "bearing": 185,
    "pitch": -0.05
   }
  ]
 },
 {
  "id": "6.1",
  "name": "Titik 6.1 · Selasar Kantor R. Wakasek & Piket",
  "code": "6.1",
  "cat": "tengah",
  "floor": 1,
  "image": "assets/panos/6.1.jpg",
  "mapPos": {
   "x": 49.2,
   "y": 72,
   "floor": 1
  },
  "northDeg": 60,
  "pos": [
   455,
   875
  ],
  "links": [
   {
    "to": "6",
    "label": "Halaman Depan Tengah (Lobi Utama) (6)",
    "yawDeg": -115
   },
   {
    "to": "5.1",
    "label": "Koridor Depan R. TU & R. Kepsek (5.1)"
   },
   {
    "to": "6.2",
    "label": "Selasar Depan Graha Adinira (6.2)"
   },
   {
    "to": "7.1",
    "label": "Koridor Depan R. Guru & Tangga Barat (7.1)",
    "yawDeg": -25
   }
  ],
  "info": []
 },
 {
  "id": "6.2",
  "name": "Titik 6.2 · Selasar Depan Graha Adinira",
  "code": "6.2",
  "cat": "tengah",
  "floor": 1,
  "image": "assets/panos/6.2.jpg",
  "mapPos": {
   "x": 49.4,
   "y": 66.8,
   "floor": 1
  },
  "northDeg": 176,
  "pos": [
   457,
   812
  ],
  "links": [
   {
    "to": "5.2",
    "label": "Koridor Depan R. Meeting & Multimedia (5.2)",
    "yawDeg": -90
   },
   {
    "to": "6.1",
    "label": "Selasar Kantor R. Wakasek & Piket (6.1)"
   },
   {
    "to": "7.1",
    "label": "Koridor Depan R. Guru & Tangga Barat (7.1)"
   },
   {
    "to": "aula",
    "label": "⭐ Masuk Graha Adinira (Aula Serbaguna) (Aula)",
    "special": true
   }
  ],
  "info": []
 },
 {
  "id": "6.3",
  "name": "Titik 6.3 · Koridor Depan Lab Fisika & Lapangan",
  "code": "6.3",
  "cat": "tengah",
  "floor": 1,
  "image": "assets/panos/6.3.jpg",
  "mapPos": {
   "x": 34.3,
   "y": 36.2,
   "floor": 1
  },
  "northDeg": -145,
  "pos": [
   320,
   440
  ],
  "links": [
   {
    "to": "7.7",
    "label": "Koridor Depan Kelas 11-1 & 11-2 (7.7)"
   },
   {
    "to": "6.4",
    "label": "Koridor Tengah Depan Ruang Arsip (6.4)"
   },
   {
    "to": "lapai",
    "label": "⭐ Masuk Lapangan Upacara & Olahraga",
    "special": true,
    "yawDeg": 20
   },
   {
    "to": "labipa",
    "label": "⭐ Masuk Laboratorium IPA & Sains",
    "special": true,
    "yawDeg": 280
   }
  ],
  "info": []
 },
 {
  "id": "6.4",
  "name": "Titik 6.4 · Koridor Tengah Depan Ruang Arsip",
  "code": "6.4",
  "cat": "tengah",
  "floor": 1,
  "image": "assets/panos/6.4.jpg",
  "mapPos": {
   "x": 49.4,
   "y": 36.3,
   "floor": 1
  },
  "northDeg": 42,
  "pos": [
   457,
   440
  ],
  "links": [
   {
    "to": "6.3",
    "label": "Koridor Depan Lab Fisika & Lapangan (6.3)"
   },
   {
    "to": "6.5",
    "label": "Koridor Depan Lab Kimia & Lapangan (6.5)"
   },
   {
    "to": "lapai",
    "label": "⭐ Masuk Lapangan Upacara & Olahraga",
    "special": true
   }
  ],
  "info": []
 },
 {
  "id": "6.5",
  "name": "Titik 6.5 · Koridor Depan Lab Kimia & Lapangan",
  "code": "6.5",
  "cat": "tengah",
  "floor": 1,
  "image": "assets/panos/6.5.jpg",
  "mapPos": {
   "x": 61.9,
   "y": 36.2,
   "floor": 1
  },
  "northDeg": 105,
  "pos": [
   570,
   440
  ],
  "links": [
   {
    "to": "5.7",
    "label": "Koridor Ujung Timur Lantai 1 (5.7)"
   },
   {
    "to": "6.4",
    "label": "Koridor Tengah Depan Ruang Arsip (6.4)"
   },
   {
    "to": "5.6",
    "label": "Koridor Depan Perpustakaan (5.6)",
    "yawDeg": -100
   },
   {
    "to": "lapai",
    "label": "⭐ Masuk Lapangan Upacara & Olahraga",
    "special": true,
    "yawDeg": 320
   },
   {
    "to": "labipa",
    "label": "⭐ Masuk Laboratorium IPA & Sains",
    "special": true
   }
  ],
  "info": []
 },
 {
  "id": "6.6",
  "name": "Titik 6.6 · Lorong Parkir Belakang & Masjid",
  "code": "6.6",
  "cat": "tengah",
  "floor": 1,
  "image": "assets/panos/6.6.jpg",
  "mapPos": {
   "x": 50.2,
   "y": 26.9,
   "floor": 1
  },
  "northDeg": 10,
  "pos": [
   464,
   327
  ],
  "links": [
   {
    "to": "5.7",
    "label": "Koridor Ujung Timur Lantai 1 (5.7)",
    "yawDeg": 55
   },
   {
    "to": "masjid",
    "label": "⭐ Masuk Masjid Nurul Ilmi (Masjid)",
    "special": true,
    "yawDeg": -75,
    "pitch": -0.1
   },
   {
    "to": "7.8",
    "label": "Koridor Samping Masjid & Kelas 11-2 (7.8)",
    "yawDeg": 235
   }
  ],
 },
 {
  "id": "7.1",
  "name": "Titik 7.1 · Koridor Depan R. Guru & Tangga Barat",
  "code": "7.1",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.1.jpg",
  "mapPos": {
   "x": 30.2,
   "y": 67.9,
   "floor": 1
  },
  "northDeg": 110,
  "pos": [
   282,
   825
  ],
  "links": [
   {
    "to": "7",
    "label": "Halaman Depan Barat (R. Guru & Lab) (7)"
   },
   {
    "to": "6.2",
    "label": "Selasar Depan Graha Adinira (6.2)"
   },
   {
    "to": "7.2",
    "label": "Koridor Depan Ruang BK & Kelas (7.2)",
    "yawDeg": 70
   },
   {
    "to": "8.5",
    "label": "🪜 Naik ke Lantai 2 (8.5)",
    "stair": true,
    "isUp": true,
    "via": "TANGGA_W",
    "yawDeg": 60
   }
  ],
  "info": [
   {
    "icon": "📚",
    "title": "Ruang Guru",
    "text": "Ruang kerja khusus bagi para guru untuk melaksanakan aktivitas administrasi, mempersiapkan kegiatan pembelajaran, serta berkoordinasi. Dilengkapi meja dan kursi kerja, fasilitas penyimpanan dokumen, serta suasana yang nyaman dan kondusif untuk menunjang aktivitas profesional tenaga pendidik.",
    "bearing": 210,
    "pitch": -0.08
   }
  ]
 },
 {
  "id": "7.2",
  "name": "Titik 7.2 · Koridor Depan Ruang BK & Kelas",
  "code": "7.2",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.2.jpg",
  "mapPos": {
   "x": 30.1,
   "y": 64,
   "floor": 1
  },
  "northDeg": 180,
  "pos": [
   265,
   780
  ],
  "links": [
   {
    "to": "7.1",
    "label": "Koridor Depan R. Guru & Tangga Barat (7.1)"
   },
   {
    "to": "7.3",
    "label": "Koridor Samping Graha Adinira Barat (7.3)"
   }
  ],
  "info": []
 },
 {
  "id": "7.3",
  "name": "Titik 7.3 · Koridor Samping Graha Adinira Barat",
  "code": "7.3",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.3.jpg",
  "mapPos": {
   "x": 30.2,
   "y": 55.4,
   "floor": 1
  },
  "northDeg": 192,
  "pos": [
   265,
   722
  ],
  "links": [
   {
    "to": "aula",
    "label": "⭐ Masuk Graha Adinira (Aula Serbaguna) (Aula)",
    "special": true
   },
   {
    "to": "7.2",
    "label": "Koridor Depan Ruang BK & Kelas (7.2)"
   },
   {
    "to": "7.4",
    "label": "Koridor Sudut Barat Daya Lapangan (7.4)"
   }
  ],
  "info": []
 },
 {
  "id": "7.4",
  "name": "Titik 7.4 · Koridor Sudut Barat Daya Lapangan",
  "code": "7.4",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.4.jpg",
  "mapPos": {
   "x": 30.2,
   "y": 49.3,
   "floor": 1
  },
  "northDeg": 175,
  "pos": [
   265,
   592
  ],
  "links": [
   {
    "to": "7.3",
    "label": "Koridor Samping Graha Adinira Barat (7.3)"
   },
   {
    "to": "7.5",
    "label": "Koridor Samping Lapangan Barat (7.5)"
   },
   {
    "to": "lapai",
    "label": "⭐ Masuk Lapangan Upacara & Olahraga",
    "special": true
   }
  ],
  "info": []
 },
 {
  "id": "7.5",
  "name": "Titik 7.5 · Koridor Samping Lapangan Barat",
  "code": "7.5",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.5.jpg",
  "mapPos": {
   "x": 30.1,
   "y": 43.5,
   "floor": 1
  },
  "northDeg": 175,
  "pos": [
   267,
   531
  ],
  "links": [
   {
    "to": "7.4",
    "label": "Koridor Sudut Barat Daya Lapangan (7.4)"
   },
   {
    "to": "7.6",
    "label": "Koridor Depan R. UKS & R. OSIS (7.6)"
   },
   {
    "to": "lapai",
    "label": "⭐ Masuk Lapangan Upacara & Olahraga",
    "special": true
   }
  ],
  "info": []
 },
 {
  "id": "7.6",
  "name": "Titik 7.6 · Koridor Depan R. UKS & R. OSIS",
  "code": "7.6",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.6.jpg",
  "mapPos": {
   "x": 30.2,
   "y": 36.2,
   "floor": 1
  },
  "northDeg": -137,
  "pos": [
   267,
   478
  ],
  "links": [
   {
    "to": "7.5",
    "label": "Koridor Samping Lapangan Barat (7.5)"
   },
   {
    "to": "7.7",
    "label": "Koridor Depan Kelas 11-1 & 11-2 (7.7)"
   }
  ],
  "info": []
 },
 {
  "id": "7.7",
  "name": "Titik 7.7 · Koridor Depan Kelas 11-1 & 11-2",
  "code": "7.7",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.7.jpg",
  "mapPos": {
   "x": 30.3,
   "y": 31.5,
   "floor": 1
  },
  "northDeg": 60,
  "pos": [
   263,
   433
  ],
  "links": [
   {
    "to": "7.6",
    "label": "Koridor Depan R. UKS & R. OSIS (7.6)",
    "yawDeg": 245
   },
   {
    "to": "7.8",
    "label": "Koridor Samping Masjid & Kelas 11-2 (7.8)",
    "yawDeg": 60
   },
   {
    "to": "6.3",
    "label": "Koridor Depan Lab Fisika & Lapangan (6.3)",
    "yawDeg": 140
   },
   {
    "to": "kelas",
    "label": "⭐ Masuk Ruang Kelas Siswa",
    "special": true
   },
    {
    "to": "8.9",
    "label": "🪜 Naik ke Lantai 2 (8.9)",
    "stair": true,
    "isUp": true,
    "via": "TANGGA_E1",
    "yawDeg": -40
   }
  ],
  "info": []
 },
 {
  "id": "7.8",
  "name": "Titik 7.8 · Koridor Samping Masjid & Kelas 11-2",
  "code": "7.8",
  "cat": "barat",
  "floor": 1,
  "image": "assets/panos/7.8.jpg",
  "mapPos": {
   "x": 30.2,
   "y": 26.8,
   "floor": 1
  },
  "northDeg": -25,
  "pos": [
   274,
   388
  ],
  "links": [
   {
    "to": "7.7",
    "label": "Koridor Depan Kelas 11-1 & 11-2 (7.7)"
   },
   {
    "to": "6.6",
    "label": "Lorong Parkir Belakang & Masjid (6.6)",
    "yawDeg": 40

   }
  ],
  "info": [
   {
    "icon": "🕌",
    "title": "Masjid Nurul Ilmi SMAN 1 Sumedang",
    "text": "Pusat kegiatan ibadah, kajian keislaman, shalat berjamaah, dan pembinaan karakter religius seluruh sivitas akademika SMAN 1 Sumedang.",
    "bearing": 48,
    "pitch": -0.08
   }
  ]
 },
 {
  "id": "8.1",
  "name": "Titik 8.1 · Bordes & Puncak Tangga Timur Lt 2",
  "code": "8.1",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.1.jpg",
  "mapPos": {
   "x": 74.3,
   "y": 70.8,
   "floor": 2
  },
  "northDeg": -35,
  "pos": [
   615,
   816
  ],
  "links": [
   {
    "to": "8.2",
    "label": "Koridor Balkon Depan Atas Ruang TU (8.2)",
    "yawDeg": 171
   },
   {
    "to": "8.14",
    "label": "Koridor Ruang Kelas 10-8 s/d 10-10 (8.14)",
    "yawDeg": 325
   },
   {
    "to": "5.3",
    "label": "🪜 Turun ke Lantai 1 (5.3)",
    "stair": true,
    "isUp": false,
    "via": "TANGGA_E1",
    "yawDeg": 30
   }
  ],
  "info": []
 },
 {
  "id": "8.2",
  "name": "Titik 8.2 · Koridor Balkon Depan Atas Ruang TU",
  "code": "8.2",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.2.jpg",
  "mapPos": {
   "x": 67.2,
   "y": 73.1,
   "floor": 2
  },
  "northDeg": 95,
  "pos": [
   615,
   925
  ],
  "links": [
   {
    "to": "8.1",
    "label": "Bordes & Puncak Tangga Timur Lt 2 (8.1)"
   },
   {
    "to": "8.3",
    "label": "Balkon Depan Tengah Lantai 2 (8.3)"
   }
  ],
  "info": []
 },
 {
  "id": "8.3",
  "name": "Titik 8.3 · Balkon Depan Tengah Lantai 2",
  "code": "8.3",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.3.jpg",
  "mapPos": {
   "x": 50,
   "y": 73,
   "floor": 2
  },
  "northDeg": 160,
  "pos": [
   459,
   925
  ],
  "links": [
   {
    "to": "8.2",
    "label": "Koridor Balkon Depan Atas Ruang TU (8.2)"
   },
   {
    "to": "8.4",
    "label": "Koridor Balkon Depan Atas Ruang Guru (8.4)",
    "yawDeg": 74
   }
  ],
  "info": []
 },
 {
  "id": "8.4",
  "name": "Titik 8.4 · Koridor Balkon Depan Atas Ruang Guru",
  "code": "8.4",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.4.jpg",
  "mapPos": {
   "x": 30.2,
   "y": 73.2,
   "floor": 2
  },
  "northDeg": -180,
  "pos": [
   285,
   929
  ],
  "links": [
   {
    "to": "8.3",
    "label": "Balkon Depan Tengah Lantai 2 (8.3)",
    "yawDeg": 275
   },
   {
    "to": "8.5",
    "label": "Bordes & Puncak Tangga Barat Lt 2 (8.5)"
   },
    {
    "to": "labkom",
    "label": "⭐ Masuk Laboratorium Komputer (Lab Kom)",
    "special": true,
    "yawDeg" : 40
   }
  ],
  "info": []
 },
 {
  "id": "8.5",
  "name": "Titik 8.5 · Bordes & Puncak Tangga Barat Lt 2",
  "code": "8.5",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.5.jpg",
  "mapPos": {
   "x": 25.1,
   "y": 69.8,
   "floor": 2
  },
  "northDeg": 120,
  "pos": [
   287,
   817
  ],
  "links": [
   {
    "to": "8.4",
    "label": "Koridor Balkon Depan Atas Ruang Guru (8.4)",
    "yawDeg":304
   },
   {
    "to": "8.6",
    "label": "Koridor Samping Aula Lantai 2 Barat (8.6)",
    "yawDeg":122
   },
   {
    "to": "7.1",
    "label": "🪜 Turun ke Lantai 1 (7.1)",
    "stair": true,
    "isUp": false,
    "via": "TANGGA_W",
    "yawDeg": 34,
    "pitch": 0.2
   },
   {
    "to": "ruangbk",
    "label": "⭐ Masuk Ruang Bimbingan Konseling (BK)",
    "special": true,
    "yawDeg": 113,
    "pitch": -0.15
   }
  ],
  "info": []
 },
 {
  "id": "8.6",
  "name": "Titik 8.6 · Koridor Samping Aula Lantai 2 Barat",
  "code": "8.6",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.6.jpg",
  "mapPos": {
   "x": 29.8,
   "y": 55.4,
   "floor": 2
  },
  "northDeg": 70,
  "pos": [
   284,
   725
  ],
  "links": [
   {
    "to": "8.5",
    "label": "Bordes & Puncak Tangga Barat Lt 2 (8.5)",
    "yawDeg": 250
   },
   {
    "to": "8.7",
    "label": "Balkon Lapangan Sisi Barat (Lt 2) (8.7)"
   }
  ],
  "info": []
 },
 {
  "id": "8.7",
  "name": "Titik 8.7 · Balkon Lapangan Sisi Barat (Lt 2)",
  "code": "8.7",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.7.jpg",
  "mapPos": {
   "x": 29.8,
   "y": 47.7,
   "floor": 2
  },
  "northDeg": 25,
  "pos": [
   283,
   602
  ],
  "links": [
   {
    "to": "8.6",
    "label": "Koridor Samping Aula Lantai 2 Barat (8.6)",
    "yawDeg":208
   },
   {
    "to": "8.8",
    "label": "Balkon Barat Depan Kelas 11-3 (8.8)"
   }
  ],
  "info": []
 },
 {
  "id": "8.8",
  "name": "Titik 8.8 · Balkon Barat Depan Kelas 11-3",
  "code": "8.8",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.8.jpg",
  "mapPos": {
   "x": 29.8,
   "y": 41.5,
   "floor": 2
  },
  "northDeg": 22,
  "pos": [
   283,
   521
  ],
  "links": [
   {
    "to": "8.7",
    "label": "Balkon Lapangan Sisi Barat (Lt 2) (8.7)"
   },
   {
    "to": "8.9",
    "label": "Sudut Balkon Barat Laut Lantai 2 (8.9)"
   }
  ],
  "info": []
 },
 {
  "id": "8.9",
  "name": "Titik 8.9 · Sudut Balkon Barat Laut Lantai 2",
  "code": "8.9",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.9.jpg",
  "mapPos": {
   "x": 30,
   "y": 35.8,
   "floor": 2
  },
  "northDeg": -5,
  "pos": [
   281,
   444
  ],
  "links": [
   {
    "to": "8.8",
    "label": "Balkon Barat Depan Kelas 11-3 (8.8)"
   },
   {
    "to": "8.10",
    "label": "Koridor Ruang Kelas 11-4 & 11-5 (8.10)",
    "yawDeg": -18
   },
   {
    "to": "8.11",
    "label": "Balkon Tengah Atas Menghadap Lapangan (8.11)",
    "yawDeg": 18
   },
  {
    "to": "7.7",
    "label": "🪜 Turun ke Lantai 1 (7.7)",
    "stair": true,
    "isUp": false,
    "via": "TANGGA_N",
    "yawDeg": -90
   }
  ],
  "info": []
 },
 {
  "id": "8.10",
  "name": "Titik 8.10 · Koridor Ruang Kelas 11-4 & 11-5",
  "code": "8.10",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.10.jpg",
  "mapPos": {
   "x": 19.3,
   "y": 35.8,
   "floor": 2
  },
  "northDeg": 180,
  "pos": [
   182,
   438
  ],
  "links": [
   {
    "to": "8.9",
    "label": "Sudut Balkon Barat Laut Lantai 2 (8.9)",
    "yawDeg": -40
   },
  {
    "to": "8.11",
    "label": "Balkon Tengah Atas Menghadap Lapangan (8.11)",
    "yawDeg": -85
   }
  ],
  "info": []
 },
 {
  "id": "8.11",
  "name": "Titik 8.11 · Balkon Tengah Atas Menghadap Lapangan",
  "code": "8.11",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.11.jpg",
  "mapPos": {
   "x": 48.9,
   "y": 35.8,
   "floor": 2
  },
  "northDeg": -65,
  "pos": [
   445,
   439
  ],
  "links": [
   {
    "to": "8.9",
    "label": "Sudut Balkon Barat Laut Lantai 2 (8.9)",
    "yawDeg":206
   },
   {
    "to": "8.12",
    "label": "Sudut Balkon Timur Laut Lantai 2 (8.12)",
    "yawDeg":23
   }
  ],
  "info": []
 },
 {
  "id": "8.12",
  "name": "Titik 8.12 · Sudut Balkon Timur Laut Lantai 2",
  "code": "8.12",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.12.jpg",
  "mapPos": {
   "x": 67.2,
   "y": 35.8,
   "floor": 2
  },
  "northDeg": 165,
  "pos": [
   610,
   438
  ],
  "links": [
   {
    "to": "8.11",
    "label": "Balkon Tengah Atas Menghadap Lapangan (8.11)",
    "yawDeg":70
   },
   {
    "to": "8.13",
    "label": "Koridor Kelas 10-5 s/d 10-7 (8.13)"
   }, 
   {
    "to": "5.7",
    "label": "🪜 Turun ke Lantai 1 (5.7)",
    "stair": true,
    "isUp": false,
    "via": "TANGGA_N",
    "yawDeg": 95
   }
  ],
  "info": []
 },
 {
  "id": "8.13",
  "name": "Titik 8.13 · Koridor Kelas 10-5 s/d 10-7",
  "code": "8.13",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/8.13.jpg",
  "mapPos": {
   "x": 67.2,
   "y": 45.1,
   "floor": 2
  },
  "northDeg": -145,
  "pos": [
   614,
   528
  ],
  "links": [
   {
    "to": "8.12",
    "label": "Sudut Balkon Timur Laut Lantai 2 (8.12)",
    "yawDeg":217
   },
   {
    "to": "8.14",
    "label": "Koridor Ruang Kelas 10-8 s/d 10-10 (8.14)",
    "yawDeg":32
   },
   {
    "to": "5.6",
    "label": "🪜 Turun ke Lantai 1 (5.6)",
    "stair": true,
    "isUp": false,
    "via": "TANGGA_N",
    "yawDeg": -55
   }
  ],
  "info": []
 },
 {
  "id": "8.14",
  "name": "Titik 8.14 · Koridor Ruang Kelas 10-8 s/d 10-10",
  "code": "8.14",
  "cat": "lt2",
  "floor": 2,
  "image": "assets/panos/9.10.jpg",
  "mapPos": {
   "x": 67.2,
   "y": 55.4,
   "floor": 2
  },
  "northDeg": 80,
  "pos": [
   617,
   709
  ],
  "links": [
   {
    "to": "8.13",
    "label": "Koridor Kelas 10-5 s/d 10-7 (8.13)",
    "yawDeg":82
   },
   {
    "to": "8.1",
    "label": "Bordes & Puncak Tangga Timur Lt 2 (8.1)",
    "yawDeg":258
   }
  ],
  "info": []
 }
];
