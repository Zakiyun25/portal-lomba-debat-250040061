# Portal Lomba Debat Kampus

Tugas mata kuliah Pengembangan Web Sisi Klien untuk membuat portal informasi dan pendaftaran lomba debat kampus menggunakan HTML, CSS, dan JavaScript native tanpa backend maupun database sungguhan.

## Identitas
- Nama: Zakiyun Alby
- NIM: 250040061
- Kelas: CA254
- Variasi: Lomba debat (form mencatat nama tim dan peran anggota, lalu data pendaftar ditampilkan di tabel yang memuat nama tim)

## Link Repository & GitHub Pages
- Repository GitHub: https://github.com/Zakiyun25/portal-lomba-debat-250040061
- GitHub Pages: https://zakiyun25.github.io/portal-lomba-debat-250040061/

## Fitur Aplikasi
- Informasi lomba debat, jadwal dan lokasi tiap babak, navigasi halaman, serta elemen gambar dan audio.
- Form pendaftaran tim (nama tim, email, nomor HP, peran 3 pembicara, dan persetujuan aturan) lengkap dengan validasi sisi klien dan pesan umpan balik.
- Penyimpanan data pendaftar di `localStorage` dan penampilan data ke dalam tabel.
- Simulasi login asinkron memakai `async/await`, penyimpanan token dummy serta sesi di `sessionStorage`, penanganan saat belum login, dan fitur logout.
- Pengaturan tata letak di `styles.css` memakai box model, Flexbox, Grid, dan media query agar tampilan menyesuaikan ukuran layar.

## Akun Login Demo
- Email: `peserta@kampus.ac.id`
- Password: `debat2026`

Catatan: Akun, token, dan penyimpanan data pada aplikasi ini hanya simulasi di browser untuk keperluan belajar, bukan autentikasi atau database asli.

## Cara Menjalankan
1. Buka folder proyek di VS Code lalu jalankan `index.html` menggunakan Live Server atau buka langsung di browser.
2. Isi form pendaftaran tim dan periksa apakah datanya muncul di tabel.
3. Coba fitur login dan logout pada bagian akses peserta.

## Penjelasan Konsep Web
- **Browser:** Aplikasi di perangkat pengguna (seperti Chrome atau Edge) yang meminta halaman web, membaca HTML, CSS, dan JavaScript, lalu menampilkannya ke layar.
- **Client:** Sisi peminta layanan di jaringan web, di mana browser bertindak sebagai client yang menjalankan tampilan dan logika JavaScript.
- **Server:** Komputer atau layanan yang menyimpan file situs dan data, lalu mengirimkannya kembali saat diminta oleh client.
- **HTTP/HTTPS:** Aturan komunikasi untuk bertukar data antara client dan server di web; HTTPS memakai enkripsi agar komunikasi lebih aman dibanding HTTP biasa.
- **DNS:** Sistem yang menerjemahkan nama domain (seperti `github.com`) menjadi alamat IP server agar browser mengetahui tujuan koneksinya.
- **Hosting:** Tempat menyimpan dan menjalankan file situs web agar bisa diakses melalui internet, yang pada tugas ini menggunakan GitHub Pages.
- **CORS:** Aturan keamanan di browser yang mengatur apakah suatu halaman web boleh mengakses sumber daya dari domain atau origin yang berbeda.