# OKR Multi — Panduan Pasang (versi 1)

App ini **baru dan terpisah** dari app OKR lama. Spreadsheet, Apps Script, dan repo GitHub-nya sendiri. App OKR lama yang dipakai CEO tidak tersentuh sama sekali.

Isi paket:
- `index.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png` — file app (jangan diedit)
- `config.js` — satu-satunya file yang Anda edit (URL Apps Script)
- `OKR_AppsScript.gs` — kode backend, ditempel ke Apps Script

## A. Pasang backend (sekali, ±10 menit)

1. Buat **Google Spreadsheet kosong baru**. Beri nama bebas, mis. "OKR Multi".
2. Menu **Extensions > Apps Script**. Hapus kode bawaan, tempel **seluruh isi** `OKR_AppsScript.gs`, klik Save.
3. Klik ikon roda gigi **Project Settings** > **Script properties** > **Add script property**:
   - Property: `SUPERADMIN_PIN` — Value: angka 6–10 digit milik Anda sendiri. Ini PIN darurat untuk mengganti PIN OKR yang terlupa. Jangan dibagikan ke Manager.
4. **Deploy > New deployment** > jenis **Web app** > Execute as: **Me** > Who has access: **Anyone** > Deploy. Izinkan akses. Salin URL yang berakhiran `/exec`.
5. Tab di Spreadsheet (Divisi, OKR, Anggota, Objective, KR, Riwayat, Catatan) dibuat otomatis saat app pertama kali dibuka. Divisi awal: **Kubah Emas Toko** dan **Kumasindo Jasa**.

## B. Pasang app (GitHub Pages)

1. Buat **repo GitHub baru** (jangan pakai repo OKR lama), mis. `okr-multi`.
2. Buka `config.js`, ganti `GANTI_DENGAN_URL_EXEC_APPS_SCRIPT` dengan URL `/exec` tadi. Boleh ganti `judul`, `brand`, `sub`. Kalau repo ini berada di akun/origin github.io yang sama dengan app lain, ganti juga `slug` dan `storage` supaya unik.
3. Upload **semua file** (kecuali `OKR_AppsScript.gs` dan `PANDUAN.md`, itu tidak perlu) ke root repo.
4. Repo > Settings > Pages > Source: branch `main`, folder `/ (root)`. Tunggu 1–2 menit, buka `https://<akun>.github.io/okr-multi/`.
5. Di HP: buka link itu, lalu **Add to Home Screen**.

## C. Pakai

- **Buka app** langsung ke daftar OKR (tidak ada login). Filter: Semua / Toko / Jasa. OKR yang diarsipkan disembunyikan; ada toggle "Tampilkan arsip".
- **Buat OKR**: nama, divisi (wajib), periode mulai–selesai, nama Manager, PIN OKR (4–8 angka), dan opsi *Salin dari OKR sebelumnya* (anggota, Objective, KR ikut; nilai dikosongkan). Pembuat otomatis masuk sebagai Manager.
- **Pilih nama**: di dalam OKR, ketuk "Pilih nama" di pojok. Anggota umum tanpa PIN, hanya bisa mengisi KR dan catatan miliknya. Tanpa memilih nama = hanya melihat. Pilihan nama diingat **per OKR**.
- **Manager**: pilih nama Manager lalu masukkan PIN OKR, atau buka tab Plans/Pengaturan lalu isi PIN. PIN hanya berlaku untuk OKR itu dan hilang saat app ditutup penuh.
- **Review**: pilih **Pekan / Bulan / 3 Bulan**. Pekan = Senin–Minggu. Bulan dan 3 Bulan dihitung dari **tanggal mulai OKR** (mulai 1 Des: Bulan 1 = 1–31 Des; 3 Bulan 1 = 1 Des–28 Feb), dipotong di tanggal selesai. Hanya KR anggota. Target = nilai yang harus dicapai di **akhir** irisan.
- **Status OKR**: Aktif / Selesai / Arsip (Pengaturan). Selesai dan Arsip hanya bisa dibaca. Tidak ada tombol hapus. Satu-satunya penghapusan adalah **Reset isi** (ketik RESET + PIN) yang hanya menghapus Objective/KR/riwayat/catatan OKR itu.
- **PIN terlupa**: di halaman daftar OKR, tautan kecil "Admin: reset PIN OKR yang terlupa". Butuh `SUPERADMIN_PIN` Anda. Setelah itu beri tahu Manager PIN barunya.
- **Tambah divisi**: buka tab `Divisi` di Spreadsheet, tambah baris: `ID` (huruf kecil/angka tanpa spasi, mis. `konsultan`), `Nama`, `Singkat` (label filter), `Urutan`. Muncul di app paling lama ±2 menit.

## D. Memperbarui

- **File app** (index.html, sw.js): upload ulang ke repo. Di HP **tutup app sepenuhnya lalu buka lagi** (kalau perlu dua kali).
- **Kode Apps Script**: tempel ulang kode, Save, lalu **Deploy > Manage deployments > pensil > Version: New > Deploy**. URL tidak berubah, data dan PIN aman. Versi 1 ini cukup di-deploy sekali.

## E. Hal yang perlu Anda tahu (batasan jujur)

1. **Membaca data itu terbuka.** Siapa pun yang punya URL app/Apps Script bisa melihat semua OKR (tidak ada OKR rahasia, sesuai keputusan). Jangan menaruh data sensitif.
2. **Siapa pun yang punya URL bisa membuat OKR baru** (belum ada kode undangan). Jangan sebar URL ke luar tim. Kalau perlu, kode undangan bisa ditambahkan di fase berikutnya.
3. **Pilih nama bukan login.** Anggota umum tidak diverifikasi; orang lain di OKR yang sama bisa memilih nama rekannya. Ini penanda, bukan keamanan. Hanya aksi Manager yang dilindungi PIN.
4. **PIN disimpan ter-hash**, jadi tidak terbaca polos di Sheet. Tapi siapa pun yang punya akses *edit* ke Spreadsheet tetap bisa mengubah data atau menimpa hash. Batasi akses Spreadsheet.
5. **Kunci salah PIN**: 5 kali salah → OKR itu terkunci 10 menit (per OKR; OKR lain tidak ikut). Super-admin punya hitungan sendiri.
6. **Edit manual di Sheet** (mis. tab Divisi) tampil di app setelah ±2 menit karena cache server.
7. Kalau server sedang sibuk menulis, aksi tulis bisa menampilkan "Server sedang sibuk, coba lagi sebentar". Membaca dan memasukkan PIN tidak antre.
8. Satu OKR menampilkan maksimal 3.000 riwayat nilai terakhir untuk Review.
9. Tidak ada migrasi dari app OKR lama. OKR lama tetap di app lama.
