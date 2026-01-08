# BAB III
# ANALISIS DAN PERANCANGAN SISTEM

## 3.1 Deskripsi Sistem
Aplikasi "Tabungan Nikah AI" adalah perangkat lunak berbasis desktop yang dirancang untuk membantu pasangan atau individu dalam merencanakan keuangan pernikahan mereka. Sistem ini mengintegrasikan kecerdasan buatan (Artificial Intelligence) melalui OpenRouter API untuk memberikan analisis personal dan rekomendasi strategi menabung yang realistis berdasarkan data pendapatan, pengeluaran, dan target waktu menikah pengguna.

## 3.2 Analisis Kebutuhan
### 3.2.1 Kebutuhan Fungsional
1.  **Sistem Login/Registrasi**: Pengguna dapat membuat akun lokal untuk menyimpan data mereka secara aman.
2.  **Manajemen Data Keuangan**: Pengguna dapat memasukkan target biaya, tanggal pernikahan, pendapatan bulanan, dan pengeluaran rutin.
3.  **AI Financial Advisor**: Sistem dapat memberikan analisis kelayakan target dan rekomendasi nominal tabungan menggunakan LLM (Large Language Model) via OpenRouter.
4.  **Simulasi Tabungan**: Fitur untuk melihat estimasi terkumpulnya dana berdasarkan skenario menabung yang berbeda.
5.  **Dashboard Monitoring**: Visualisasi progres tabungan dalam bentuk grafik dan persentase pencapaian.

### 3.2.2 Kebutuhan Non-Fungsional
1.  **Usability**: Antarmuka pengguna (UI) harus intuitif, bersih (clean design), dan mudah digunakan oleh orang awam.
2.  **Performance**: Aplikasi harus ringan dan responsif pada sistem operasi Windows.
3.  **Security**: API Key disimpan dan digunakan dengan aman. Data keuangan disimpan secara lokal (offline-first).

## 3.3 Arsitektur Sistem
Sistem dibangun menggunakan arsitektur **Electron** yang menggabungkan fleksibilitas web technologies dengan kemampuan native desktop.

-   **Frontend (Renderer Process)**:
    -   Menggunakan HTML5, CSS3 (Modern/Glassmorphism), dan JavaScript.
    -   Framework UI: Bootstrap / Tailwind (atau Custom CSS).
    -   Chart.js untuk visualisasi data.
-   **Backend (Main Process - Node.js)**:
    -   Mengelola lifecycle aplikasi.
    -   Menangani penyimpanan data lokal (`electron-store`).
    -   Menangani komunikasi aman dengan OpenRouter API.
-   **External Service**:
    -   **OpenRouter API**: Menyediakan akses ke model LLM (seperti Llama 3, Mistral, atau GPT) untuk analisis keuangan.

**Diagram Arsitektur Sederhana:**
`User Interface` <--> `Electron Renderer` <--(IPC)--> `Electron Main` <--(HTTPS)--> `OpenRouter API`
                                                |
                                                v
                                           `Local Storage (JSON)`

## 3.4 Desain Flowchart Aplikasi
1.  **Start** -> Splash Screen.
2.  **Login Page**: Cek kredensial. Jika baru, user melakukan Registrasi.
3.  **Main Dashboard**: Menampilkan ringkasan (Target vs Terkumpul).
4.  **Input Data**: User memasukkan/mengupdate data keuangan (Gaji, Biaya Nikah, dll).
5.  **Request AI Analysis**:
    -   User menekan tombol "Analisis AI".
    -   Sistem mengirim prompt berisi data anonim ke OpenRouter.
    -   AI merespon dengan saran dan kalkulasi.
    -   Sistem menampilkan hasil analisis.
6.  **Update Tabungan**: User input nominal yang baru ditabung -> Database update -> Grafik update.
7.  **End**.

## 3.5 Use Case Sederhana
-   **Actor**: Calon Pengantin.
-   **Main Use Cases**:
    -   *Mengelola Profil Keuangan*: Input gaji, target.
    -   *Melihat Analisis*: Mendapatkan saran dari AI.
    -   *Mencatat Tabungan*: Input transaksi menabung.
    -   *Melihat Progres*: Melihat sisa target dan waktu.

---
*Dokumen ini disusun sebagai bagian dari perancangan Tugas Akhir.*
