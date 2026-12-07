# Panduan Video Presentasi UTS DPW1

**Target durasi:** sekitar 11 menit. Sesuaikan tempo bicara dan beri jeda saat berpindah halaman. Ganti `[Nama]`, `[NIM]`, dan `[Kelas]` sebelum rekaman.

## 00:00–00:50 — Pembukaan

Halo, perkenalkan nama saya **[Nama]**, NIM **[NIM]**, dari kelas **[Kelas]**. Pada video ini saya akan mempresentasikan project Ujian Tengah Semester mata kuliah Desain dan Pemrograman Web 1. Project yang saya buat bernama **Jelajah Jogja**, sebuah konsep UMKM di bidang jasa paket wisata dan pengalaman lokal di Yogyakarta.

Di video ini saya akan menjelaskan latar belakang dan tujuan project, menunjukkan lima halaman publik, lalu memperlihatkan lima halaman admin untuk mengelola katalog. Saya juga akan menjelaskan teknologi yang dipakai, hal yang sudah berfungsi, dan batasan dari versi demonstrasi ini.

## 00:50–02:00 — Latar belakang dan tujuan

Usaha kecil yang menawarkan perjalanan atau pengalaman lokal membutuhkan cara yang sederhana untuk memperkenalkan paketnya kepada calon pelanggan. Informasi seperti nama paket, kategori, harga, dan gambaran kegiatan sebaiknya mudah ditemukan. Di sisi pengelola, daftar produk juga perlu disusun rapi supaya perubahan katalog lebih mudah dipantau.

Jelajah Jogja dibuat sebagai contoh solusi untuk kebutuhan itu. Pengunjung dapat mengenal usaha, menelusuri pilihan paket, membaca detail, dan mengirim pertanyaan melalui halaman kontak. Pengelola memiliki area admin untuk melihat ringkasan produk dan mengelola data katalog.

Tujuan project ini bukan membuat sistem pemesanan produksi, tetapi merancang antarmuka web yang jelas, konsisten, dan responsif sebagai dasar pengembangan UMKM digital.

## 02:00–03:00 — Konsep usaha dan pengguna

Pengguna utama situs publik adalah calon wisatawan yang sedang mencari pengalaman di Yogyakarta. Mereka mungkin ingin melihat pilihan perjalanan, memahami perkiraan harga, lalu menanyakan informasi lebih lanjut. Karena itu, menu publik dibuat singkat: Beranda, Produk, Tentang Kami, dan Kontak.

Pengguna area admin adalah pemilik atau pengelola usaha. Mereka membutuhkan ringkasan katalog, daftar produk, status aktif atau draft, stok, dan aksi untuk menambah, mengubah, atau menghapus produk. Contoh produk di project ini meliputi paket Jelajah Prambanan, perjalanan pagi di Hutan Pinus Mangunan, petualangan Goa Pindul, tur budaya Keraton, dan perjalanan senja di Parangtritis.

Nama paket dan harga merupakan data demonstrasi. Untuk digunakan oleh usaha sungguhan, data harus diganti dengan informasi dan harga resmi dari pengelola.

## 03:00–04:00 — Demo beranda publik

**[Buka `index.html` dan tunjukkan bagian atas halaman.]**

Beranda menggunakan identitas Jelajah Jogja dan menjelaskan nilai utama usaha, yaitu pengalaman lokal yang membantu pengunjung mengenal budaya dan alam Yogyakarta. Tombol di bagian utama mengarahkan pengunjung ke katalog paket. Di bawahnya ada pengantar singkat dan beberapa paket pilihan agar pengunjung langsung mendapat gambaran layanan yang ditawarkan.

Tampilan memakai latar terang, warna hijau, tipografi yang mudah dibaca, dan foto ilustrasi. Header tetap berada di bagian atas saat halaman digulir. Pada layar kecil, navigasi berubah menjadi menu ringkas. Dengan begitu, pengunjung tetap dapat berpindah halaman melalui komputer maupun ponsel.

## 04:00–05:15 — Katalog dan detail produk

**[Klik menu Produk. Coba kotak pencarian, lalu buka satu paket.]**

Halaman Produk menampilkan katalog dalam bentuk kartu. Setiap kartu menunjukkan kategori, lokasi, nama paket, ringkasan, dan harga contoh. Kotak pencarian dapat digunakan untuk menyaring paket berdasarkan nama atau informasinya. Jika tidak ada hasil, halaman menampilkan pesan bahwa paket yang cocok belum ditemukan.

Saat satu kartu dibuka, pengunjung masuk ke halaman Detail Produk. Halaman ini memberi deskripsi lebih lanjut dan catatan perjalanan. Tombol “Tanyakan paket” mengarahkan pengunjung ke halaman Kontak dan membawa konteks produk yang dipilih. Informasi ini membuat alur dari melihat paket hingga mengajukan pertanyaan terasa lebih terhubung.

Detail paket juga mengingatkan pengunjung untuk memeriksa jadwal dan ketersediaan. Informasi biaya di situs ini masih contoh, jadi tidak boleh dianggap sebagai penawaran resmi.

## 05:15–06:15 — Tentang kami dan kontak

**[Buka Tentang Kami, kemudian Kontak.]**

Halaman Tentang Kami menjelaskan ide usaha, sasaran, dan nilai seperti lokal, bertanggung jawab, dan ramah. Bagian ini membantu calon pelanggan memahami pendekatan usaha, bukan hanya melihat daftar harga.

Halaman Kontak menyediakan formulir untuk nama, email, topik, dan pesan. Pada versi tugas ini formulir hanya demonstrasi. Saat dikirim, pesannya tersimpan di browser yang sedang digunakan, tetapi belum dikirim melalui email atau server. Keterangan ini ditampilkan agar pengunjung mengetahui fungsi formulir yang sebenarnya.

## 06:15–07:15 — Teknologi dan struktur halaman

Project dibuat menggunakan HTML untuk struktur, CSS untuk tata letak dan tampilan, serta JavaScript untuk interaksi ringan. JavaScript mengisi kartu produk, menyaring katalog, menampilkan detail berdasarkan pilihan produk, dan menyimpan data demo di penyimpanan lokal browser.

Project publik terdiri dari lima file HTML: beranda, katalog, detail produk, tentang kami, dan kontak. Area admin juga terdiri dari lima halaman HTML. Keduanya menggunakan file CSS dan JavaScript terpisah supaya struktur konten dan perilaku interaktif lebih mudah dipahami. Tidak ada proses instalasi paket tambahan untuk menjalankan versi ini.

## 07:15–08:15 — Demo dashboard admin

**[Klik Admin, isi kolom login, lalu buka Dashboard.]**

Dashboard admin menampilkan jumlah produk, jumlah produk aktif, dan produk dengan stok lima atau kurang. Tabel ringkasan menampilkan sebagian produk terkini. Dari halaman ini pengelola dapat menuju daftar produk atau langsung membuka formulir tambah produk.

Sidebar memberi akses tetap ke Dashboard dan Produk, juga menyediakan tautan untuk membuka situs publik dan kembali ke halaman login. Pada layar kecil, sidebar menyesuaikan menjadi navigasi ringkas. Login pada project ini adalah antarmuka demonstrasi: belum memeriksa akun atau menerapkan autentikasi.

## 08:15–09:30 — Demo pengelolaan produk

**[Buka Produk, tunjukkan badge, cari produk, lalu buka Edit.]**

Daftar produk menggunakan tabel yang memuat nama, kategori, harga, stok, status, dan kolom aksi. Badge membedakan status Aktif dan Draft. Pengelola dapat mencari berdasarkan nama atau kategori, membuka formulir edit, atau menghapus baris dengan konfirmasi. Tombol Tambah Produk membuka formulir untuk memasukkan produk baru.

Form tambah dan edit meminta nama, kategori, harga, stok, status, serta deskripsi. Setelah disimpan, perubahan tersimpan di localStorage browser dan daftar produk diperbarui. Tabel dapat digulir secara horizontal pada layar yang sempit agar setiap kolom tetap dapat dibaca.

**[Bila waktu cukup, tambahkan produk contoh lalu tunjukkan hasilnya di daftar.]**

## 09:30–10:25 — Responsivitas dan batasan

Layout menggunakan media query untuk mengatur navigasi, kolom katalog, tabel, dan formulir pada ukuran layar berbeda. Saya juga membatasi lebar konten agar tampilan komputer tidak terlalu melebar. Pada perangkat ponsel, kartu produk tersusun satu kolom dan navigasi utama berubah menjadi menu.

Batasan utama project adalah belum ada server, database, pemrosesan pembayaran, atau autentikasi admin. Data admin bersifat lokal pada browser. Situs ini merupakan prototipe antarmuka, belum untuk menerima pesanan sungguhan. Tahap pengembangan selanjutnya dapat menghubungkan katalog dengan database, membuat autentikasi, dan mengirim formulir kontak ke layanan backend.

## 10:25–11:00 — Penutup

Sebagai kesimpulan, Jelajah Jogja menyatukan halaman publik untuk memperkenalkan layanan UMKM dan area admin untuk mengelola katalog. Project ini sudah memiliki sepuluh halaman, dengan navigasi dan gaya yang konsisten serta tampilan yang menyesuaikan perangkat.

Demikian presentasi project UTS DPW1 dari saya. Terima kasih sudah menyimak. Saya terbuka untuk masukan dan pertanyaan. Selamat pagi atau siang.

## Sebelum mengumpulkan

- Rekam sambil memperlihatkan halaman publik dan admin sesuai urutan demo.
- Ganti placeholder identitas dan pastikan suara serta teks layar terdengar/terbaca.
- Unggah video ke platform yang diperbolehkan dosen, atur akses agar dosen dapat menonton, lalu tempel tautannya pada formulir pengumpulan.
