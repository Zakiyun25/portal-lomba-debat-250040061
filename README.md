# Portal Lomba Debat Kampus

Tugas mata kuliah Pengembangan Web Sisi Klien untuk membuat portal informasi dan pendaftaran kegiatan kampus memakai HTML, CSS, dan JavaScript native (tanpa backend dan database asli)[cite: 1, 2].

## Identitas
- Nama: Zakiyun Alby
- NIM: 240040145
- Kelas: CA254
- Variasi: Lomba debat (form mencatat nama tim dan peran anggota, lalu data pendaftar tampil di tabel yang memuat nama tim)[cite: 8]

## Link Repository & GitHub Pages
- Repository GitHub: https://github.com/Zakiyun25/portal-lomba-debat-250040061
- GitHub Pages: https://zakiyun25.github.io/portal-lomba-debat-250040061/

## Fitur Aplikasi
- Info kegiatan lomba debat, jadwal/lokasi tiap babak, navigasi, serta elemen gambar dan audio[cite: 1, 2].
- Form pendaftaran tim (nama tim, email, no HP, peran 3 pembicara, dan persetujuan aturan) dengan validasi sisi klien dan pesan error/info[cite: 2, 8].
- Penyimpanan data tim di `localStorage` dan tampilan data pendaftar di tabel[cite: 2, 8].
- Simulasi login pakai `async/await`, simpan token dummy serta sesi di `sessionStorage`, penanganan saat belum login, dan tombol logout.
- File CSS terpisah (`styles.css`) dengan box model, Flexbox, Grid, dan media query agar tampilan menyesuaikan ukuran layar.

## Akun Login Demo
- Email: `peserta@kampus.ac.id`
- Password: `debat2026`

Catatan: Akun, token, dan penyimpanan data di proyek ini cuma simulasi di browser untuk belajar. Jangan menaruh password asli, token rahasia, atau data sensitif ke repository[cite: 1, 2, 3].

## Cara Menjalankan
1. Buka folder proyek di VS Code lalu jalankan `index.html` pakai Live Server atau buka langsung di browser.
2. Coba isi form pendaftaran tim dan cek apakah datanya masuk ke tabel.
3. Coba login dan logout di bagian login peserta.

## Penjelasan Konsep Web
- **Browser:** Aplikasi di perangkat pengguna (seperti Chrome atau Edge) yang meminta halaman web, membaca HTML dan CSS, menjalankan JavaScript, lalu menampilkannya ke layar.
- **Client:** Pihak yang mengirim permintaan ke server dalam jaringan web. Di tugas ini browser berperan sebagai client yang menjalankan tampilan dan logika JavaScript.
- **Server:** Komputer atau layanan yang menyimpan file situs atau data dan mengirimkannya saat diminta oleh client.
- **HTTP/HTTPS:** Aturan komunikasi untuk bertukar data antara client dan server di web. HTTPS menambahkan enkripsi agar data lebih aman dibanding HTTP biasa.
- **DNS:** Sistem yang menerjemahkan nama domain (seperti `github.com` atau `github.io`) menjadi alamat IP server supaya browser tahu tujuan koneksinya.
- **Hosting:** Tempat menyimpan dan menjalankan file situs web agar bisa diakses lewat internet. Pada tugas ini situs di-hosting menggunakan GitHub Pages[cite: 2].
- **CORS:** Mekanisme keamanan di browser yang mengatur apakah suatu halaman web dari origin tertentu diizinkan mengakses sumber daya dari origin lain.git add README.md
git commit -m "tambah README identitas, panduan, dan penjelasan konsep web"
git push