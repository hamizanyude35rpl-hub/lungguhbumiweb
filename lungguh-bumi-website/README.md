# PT Lungguh Bumi Kontraktor — Website

Website company profile berbahasa Indonesia, dibuat dengan HTML, CSS, dan JavaScript.

## Menjalankan di VS Code
1. Ekstrak ZIP.
2. Buka folder `lungguh-bumi-website` di VS Code.
3. Jalankan `index.html` dengan Live Server.
4. Panel pengelola lokal dapat dibuka melalui `admin.html`.

## Fitur website
- Navigasi responsif dan animasi saat halaman digulir.
- Profil perusahaan, visi, misi, dan lima layanan sesuai company profile.
- Empat proyek awal: Rumah Mojosari, Skyland Sekarpuro, Gudang KIG, dan Rumah Buduran.
- Filter kategori dan detail proyek.
- Form konsultasi yang menyiapkan pesan WhatsApp.
- Tautan WhatsApp, email, dan Instagram.
- FAQ dan tombol kembali ke atas.

## Informasi perusahaan yang dipasang
- Nama: PT Lungguh Bumi Kontraktor
- WhatsApp: +62 857-5526-8370
- Email: pt.lungguh.bumi.kontraktor@gmail.com
- Instagram: @lungguhbumi.kontraktor
- Alamat: Wisma Punggung Permai Blok AB, RT 001/RW 004, Desa Tunggalpager, Kec. Pungging, Kab. Mojokerto, Jawa Timur 61384
- Domain tujuan: https://lungguhbumi.co.id

## Panel pengelola — batasan penting
`admin.html` saat ini adalah prototipe lokal. Proyek tambahan disimpan di `localStorage` browser, jadi hanya terlihat pada browser/perangkat yang sama. Ini BUKAN sistem admin aman untuk dipasang di domain publik. Jangan masukkan data rahasia. Untuk penggunaan sungguhan, perlu backend, database, login server-side, validasi unggahan foto, dan aturan akses (misalnya Supabase atau backend Node.js).

## Sebelum dipublikasikan
- Pastikan semua data kontak dan alamat benar.
- Periksa hak penggunaan foto proyek.
- Hubungkan domain dan hosting.
- Implementasikan backend admin yang aman sebelum membuka panel admin di internet.
- Form saat ini membuka WhatsApp; belum menyimpan prospek ke database atau mengirim email otomatis.
