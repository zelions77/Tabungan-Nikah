# Tabungan Nikah AI

Aplikasi desktop berbasis **Electron** untuk membantu pasangan merencanakan keuangan pernikahan mereka dengan cerdas. Dilengkapi dengan **Analisis AI** untuk memberikan rekomendasi finansial yang personal.

## 🌟 Fitur Utama

- **Dashboard Keuangan**: Ringkasan target biaya, total terkumpul, dan hitung mundur hari menuju hari H.
- **Pencatatan Tabungan**: Input tabungan rutin dan lacak riwayat pemasukan dana.
- **Visualisasi Grafik**: Pantau progres tabungan melalui grafik interaktif (Line Chart).
- **Analisis AI Cerdas**:
  - Terintegrasi dengan **OpenRouter API** (Model: NVIDIA Nemotron).
  - Memberikan status kelayakan rencana (Sangat Mungkin/Perlu Penyesuaian).
  - Rekomendasi nominal tabungan bulanan otomatis.
  - Tips keuangan yang disesuaikan dengan pendapatan dan pengeluaran.
- **Manajemen Akun Sederhana**: Sistem profil pengguna lokal (Registrasi/Login) untuk memisahkan data.
- **Keamanan Privasi**: Data tersimpan secara lokal di perangkat pengguna.

## 🛠️ Teknologi yang Digunakan

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Framework**: [Electron.js](https://www.electronjs.org/)
- **Visualisasi**: [Chart.js](https://www.chartjs.org/)
- **Penyimpanan**: `electron-store` (Local JSON Storage)
- **AI Integration**: OpenRouter API (`fetch` API)

## 📋 Prasyarat

Pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/) (versi 16 atau lebih baru)
- [npm](https://www.npmjs.com/)

## 🚀 Cara Instalasi

1. **Clone repository ini** (atau ekstrak folder project):
   ```bash
   git clone <repository-url>
   cd "TABUNGAN NIKAH"
   ```

2. **Instal dependensi**:
   ```bash
   npm install
   ```

3. **Konfigurasi API Key (Opsional)**:
   Buat file `.env` di root folder jika ingin menetapkan API Key default:
   ```env
   OPENROUTER_API_KEY=your_api_key_here
   ```
   *Catatan: Anda juga bisa memasukkan API Key langsung melalui menu Pengaturan di dalam aplikasi.*

## 💻 Cara Menjalankan Aplikasi

Jalankan perintah berikut di terminal:
```bash
npm start
```
Atau untuk mode pengembangan:
```bash
npm run dev
```

## 📖 Panduan Penggunaan

1. **Registrasi/Login**: Buat akun baru atau masuk dengan akun yang sudah ada.
2. **Input Data Awal**: Masuk ke menu **"Input Data Keuangan"** dan isi:
   - Target Biaya Nikah
   - Tanggal Rencana Menikah
   - Pendapatan Bulanan
   - Pengeluaran Rutin
3. **Minta Analisis AI**: Buka menu **"Analisis AI"** dan klik tombol untuk mendapatkan saran finansial.
4. **Menabung**: Catat setiap tabungan baru di Beranda. Grafik akan otomatis terupdate.

## 📂 Struktur Proyek

```
TABUNGAN NIKAH/
├── main.js              # Main Process Electron
├── src/
│   ├── index.html       # UI Utama
│   ├── css/
│   │   └── style.css    # Styling
│   └── js/
│       └── renderer.js  # Frontend Logic & UI Interaction
├── .env                 # Konfigurasi Environment (API Key)
└── package.json         # Dependensi & Script
```

## ⚠️ Catatan Penting

- Aplikasi ini membutuhkan koneksi internet untuk fitur **Analisis AI**.
- Data disimpan secara lokal di komputer Anda (`AppData` folder), sehingga aman namun tidak tersinkronisasi antar perangkat.

---
**Dibuat oleh Mahasiswa - Semester 5**
