# 🎯 Belajar CPNS SKD

Platform belajar interaktif untuk persiapan ujian CPNS — Seleksi Kompetensi Dasar (SKD).  
Tanpa login. Tanpa server. Langsung pakai.

---

## ✨ Fitur

| Fitur | Keterangan |
|---|---|
| 📚 **Belajar** | Teori ringkas, contoh soal, dan tips cepat per topik |
| ⚡ **Cara Cepat** | Cheat sheet semua topik — bisa dicetak |
| 📝 **Try Out** | Simulasi SKD dengan timer, mode per topik atau Full SKD |
| 💡 **Pembahasan** | Review soal lengkap dengan penjelasan langkah per langkah |
| 🔍 **Bank Soal** | 195+ soal dari 13 topik, bisa filter dan expand pembahasan |
| 📊 **Riwayat** | Grafik tren skor, statistik, dan histori semua sesi |

---

## 📖 Topik yang Tersedia

### TIU — Tes Intelegensia Umum
- 🔗 Analogi
- 🔀 Silogisme
- 📈 Penalaran Induktif
- 🧩 Logika Analitik
- 🔢 Berhitung
- ⚖️ Perbandingan

### TWK — Tes Wawasan Kebangsaan
- 🇮🇩 Nasionalisme
- 🏛️ Pilar Negara
- 🛡️ Anti Radikalisme
- 🌐 Jaringan Kerja

### TKP — Tes Karakteristik Pribadi
- ✨ Integritas
- 🤝 Jejaring Kerja
- 🏢 Pelayanan Publik

> **7 topik tambahan** akan hadir setelah sesi bimbel berikutnya. Cukup tambah file JSON — tidak perlu ubah kode.

---

## 🚀 Cara Jalankan Lokal

```bash
# 1. Masuk ke folder proyek
cd cpns-web

# 2. Install dependencies
npm install

# 3. Jalankan dev server
npm run dev
```

Buka `http://localhost:5173` di browser.

### Build untuk production

```bash
npm run build
```

Output ada di folder `dist/` — siap di-upload ke hosting manapun.

---

## 🌐 Deploy (Gratis)

### Vercel (Paling Mudah)
1. Push repo ini ke GitHub
2. Buka [vercel.com](https://vercel.com) → login dengan GitHub
3. Import repo → klik **Deploy**
4. Selesai — dapat URL seperti `cpns-web.vercel.app`

### Netlify
1. `npm run build`
2. Drag & drop folder `dist/` ke [netlify.com/drop](https://app.netlify.com/drop)
3. Langsung live

### GitHub Pages
1. Push ke GitHub
2. Settings → Pages → Source: **GitHub Actions**
3. Tambah workflow file (lihat [dokumentasi Vite](https://vitejs.dev/guide/static-deploy.html#github-pages))

---

## 📂 Struktur Proyek

```
cpns-web/
├── public/              # Aset statis
├── src/
│   ├── data/
│   │   ├── topics.json          # Metadata semua topik
│   │   └── materi/              # Konten per topik (JSON)
│   ├── components/      # Komponen UI reusable
│   ├── pages/           # Satu file per halaman
│   ├── store/           # Zustand state management
│   ├── types/           # TypeScript interfaces
│   └── utils/           # Helper functions
├── .gitignore
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## ➕ Cara Tambah Topik Baru

Pas dapat materi baru dari bimbel:

1. **Buat file JSON materi** di `src/data/materi/<topik-id>.json`

```json
{
  "id": "nama-topik",
  "teori": [{ "judul": "...", "isi": "..." }],
  "tips": ["tip 1", "tip 2"],
  "jebakanUmum": ["jebakan 1"],
  "contohSoal": [{
    "soal": "...",
    "opsi": ["A", "B", "C", "D", "E"],
    "jawaban": 0,
    "pembahasan": "..."
  }],
  "bankSoal": [{
    "id": "topik-001",
    "soal": "...",
    "opsi": ["A", "B", "C", "D", "E"],
    "jawaban": 2,
    "tingkat": "mudah",
    "pembahasan": "..."
  }]
}
```

2. **Update `topics.json`** — ubah `"tersedia": false` → `"tersedia": true` (atau tambah entri baru)

3. **Build ulang dan deploy**

```bash
npm run build
```

Tidak perlu sentuh kode komponen sama sekali.

---

## 🛠️ Tech Stack

| Layer | Library |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| State | Zustand |
| Grafik | Recharts |
| Storage | localStorage (tidak ada backend) |

---

## 📋 Aturan Penilaian SKD

| Kategori | Passing Grade | Bobot Benar | Bobot Salah |
|---|---|---|---|
| TWK | 65 | +5 | 0 |
| TIU | 80 | +5 | 0 |
| TKP | 166 | 1–5 (skala) | 0 (tidak ada nilai minus) |

---

## 📄 Lisensi

MIT — bebas digunakan dan dimodifikasi.

---

> Semangat lolos CPNS! 💪
