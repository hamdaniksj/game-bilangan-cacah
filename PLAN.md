# Game Plan: Petualangan Bilangan Cacah

> **Pembaruan permainan tak terbatas:** Soal kini dibuat secara acak untuk lima jenis materi. Level bertambah tanpa batas ketika jawaban benar, berkurang satu tingkat (minimum 1) ketika jawaban belum tepat, dan kesulitan angka meningkat secara bertahap sambil tetap membatasi hasil pada 100.000. Poin, kombo, dan hadiah buah menambah ritme permainan.

## Risk Tasks

### 1. Transisi jawaban dan level
- **Mengapa diisolasi:** Satu klik jawaban harus sekaligus mengunci pilihan, menunjukkan evaluasi, memperbarui level, menggerakkan maskot, lalu menghadirkan soal baru tanpa memproses klik ganda.
- **Pendekatan:** Gunakan status eksplisit `ready`, `feedback`, dan `complete`; status `feedback` menonaktifkan semua pilihan sampai jeda selesai. Tingkat dibatasi pada 1–5, dengan jawaban benar naik satu tingkat dan jawaban keliru turun satu tingkat.
- **Verifikasi:** Jawaban benar memindahkan maskot tepat satu pos naik; jawaban keliru memindahkannya tepat satu pos turun; tombol tidak dapat diklik dua kali selama transisi; level 1 tidak turun di bawah 1 dan level 5 memicu layar puncak.

### 2. Adegan pohon dan karakter pada ukuran layar berbeda
- **Mengapa diisolasi:** Posisi dahan dan maskot perlu tetap terbaca pada desktop serta ponsel tanpa menutupi kartu soal.
- **Pendekatan:** Render pohon sebagai adegan Babylon dengan background bertekstur dan bidang maskot; gunakan koordinat checkpoint proporsional di dunia adegan. HUD React diposisikan sebagai lapisan DOM yang berpindah menjadi susunan vertikal pada layar sempit.
- **Verifikasi:** Maskot bergerak mulus antara posisi checkpoint dalam 650–800 ms, tidak melewati batas pohon, dan tetap terlihat bersama kartu soal pada viewport desktop maupun ponsel.

## Main Build

Buat permainan pilihan ganda dengan materi bilangan cacah hingga 100.000 untuk kelas 5 SD. Bank soal memuat penjumlahan, pengurangan, perkalian, pembagian dengan hasil bulat, dan soal cerita. Setiap soal menyediakan empat opsi unik, satu jawaban benar, penjelasan ringkas, serta label jenis operasi.

- **Aset:**
  - `kanopi-forest-background` — latar adegan pohon, 1920×1080, memenuhi bidang permainan.
  - `pendaki-cilik` — maskot penjelajah, 176×264 px pada adegan.
  - `tunas-logo` — logo aplikasi, 56×56 px pada header dan favicon.
  - `jurnal-matematika` — ilustrasi dekoratif kartu soal, 148×196 px.
  - `petualangan-bilangan-cacah-reference` — target QA visual, tidak dimuat saat runtime.
- **Verifikasi:**
  - Semua pilihan jawaban dapat dipilih dengan mouse, sentuh, dan keyboard.
  - Soal mencakup kelima jenis materi dan angka tidak melebihi 100.000.
  - Indikator level, jumlah jawaban benar, dan progres pohon selalu konsisten.
  - Tampilan tidak meluap atau tertutup pada lebar 360 px, 768 px, dan 1280 px.
  - Tidak ada tekstur hilang, teks sulit dibaca, atau galat konsol saat dimainkan.
  - Konsistensi dengan target visual: hutan buku cerita terang, kartu jurnal krem, hijau kanopi, dan aksen oranye mangga.
  - Mode `?demo` menampilkan soal aktif serta maskot pada level menengah secara deterministik untuk pemeriksaan visual.
