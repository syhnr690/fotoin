# fotoin

Photobooth online. Next.js (JavaScript), tanpa database di tahap 1.

## Jalankan di Mac

1. Ekstrak zip, buka folder `fotoin` di VS Code (File > Open Folder).
2. Buka terminal (menu Terminal > New Terminal). Cek `node -v`, harus 20.9 ke atas.
3. `npm install`
4. `npm run dev`
5. Buka http://localhost:3000 lalu izinkan kamera.

Berhenti: tekan Ctrl+C di terminal.

### Coba di HP (Wi-Fi yang sama)

Kamera di HP butuh HTTPS. Jalankan `npm run dev:hp`, cari IP Mac (`ipconfig getifaddr en0`),
lalu buka `https://IP-MAC:3000` di HP. Browser akan memperingatkan sertifikat lokal; itu wajar
untuk tes sendiri. Kalau HP tetap menolak, pakai hosting (mis. Vercel) untuk tes.

## Struktur

```
app/
  page.js              Beranda
  mode/                Pilih mode
  foto/                Kamera (Mode Langsung)
  hias/                Frame, filter, stiker, teks
  hasil/               Unduh, cetak, bagikan
  bayar/               Frame premium (belum aktif)
  ldr/                 Foto sisi kiri
  ldr/kirim/           Simpan sisi kiri, tampilkan link
  ldr/[kode]/          Foto sisi kanan
  ldr/[kode]/hasil/    Strip berdua (menunggu pasangan otomatis)
  api/ldr, api/ldr/[kode]  Simpan/ambil sesi LDR
  api/bayar            Belum aktif (pembayaran disembunyikan)
  globals.css          Warna dan gaya
components/            Header, Camera, Strip, Pills, BelumAdaFoto
lib/
  config.js            Harga dan teks yang belum diisi
  frames.js            Daftar frame (gratis / premium)
  renderStrip.js       Gambar strip (preview = hasil unduhan)
  store.js             Simpan foto sementara di browser
  ldrStore.js          Simpan sesi LDR di server (Vercel Blob / file lokal)
  ldrClient.js, ldrValid.js  Panggil API dan validasi foto
```

## Status

| Tahap | Isi | Status |
|---|---|---|
| 1 | Mode Langsung: kamera, 3/4 foto, frame, filter, stiker, teks, unduh, cetak | Jalan |
| 2 | Mode LDR: server, penyimpanan foto, link | Jalan (butuh Vercel Blob saat deploy) |
| 3 | Frame premium: payment gateway, QRIS dinamis, webhook | Disembunyikan (`PEMBAYARAN_AKTIF = false` di `lib/config.js`) |

## Sebelum rilis

- Cek teks `KEBIJAKAN_FOTO` di `lib/config.js` dan tambahkan kontak pengelola.
- Frame premium sekarang digambar di browser, jadi orang yang paham teknis bisa mengakalinya.
  Kalau itu penting, di tahap 3 gambar file tanpa tanda "CONTOH" di server setelah lunas.
- Tampilan beranda masih lebih sederhana daripada desain canvas (belum ada stiker hiasan,
  pita berjalan, dan contoh strip).

## Deploy (git lalu Vercel)

LDR menyimpan foto di Vercel Blob. Di lokal tanpa token, sesi disimpan di folder `.ldr-data`
(tidak ikut git). Di Vercel: buat Blob store (Storage > Blob, tipe private) dan hubungkan ke project,
sehingga `BLOB_STORE_ID` (atau `BLOB_READ_WRITE_TOKEN`) terisi otomatis. Tanpa itu, LDR gagal menyimpan di Vercel.
Link LDR berlaku `MASA_LINK_JAM` jam (`lib/config.js`); file lama belum dihapus otomatis.

## Simpan ke Google Drive (nickname + PIN)

Halaman `/simpan`: user isi nickname + PIN, strip jadi disimpan ke subfolder bernama nickname
di dalam folder induk Drive (`1GNuXAFnDuWyoUQGcqNe6aEI_TmCR_BDP`). Nickname baru otomatis dibuatkan folder;
nickname yang sudah ada harus PIN-nya cocok. Nickname tidak membedakan huruf besar/kecil.
Tanpa env di bawah, file ditulis ke `.simpan-data/` (lokal saja, diabaikan git).

### Opsi 1 (Termudah): Google Apps Script sebagai API

1. Buka https://script.google.com menggunakan akun Google pemilik folder Drive.
2. Buat project baru, salin isi file `apps-script/Code.gs` ke editor.
3. Klik **Deploy > New deployment > Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Salin Web App URL (`https://script.google.com/macros/s/.../exec`), lalu isi env `APPS_SCRIPT_URL` di `.env.local` atau hosting/Vercel.
5. (Opsional) Tambahkan Script Property `APPS_SCRIPT_SECRET` di Apps Script dan samakan dengan env `APPS_SCRIPT_SECRET`.

### Opsi 2: Env Google OAuth langsung

Env yang dibutuhkan di Vercel (dan `.env.local` kalau mau tes Drive dari lokal):

| Env | Isi |
|---|---|
| `GOOGLE_DRIVE_FOLDER_ID` | `1GNuXAFnDuWyoUQGcqNe6aEI_TmCR_BDP` (folder induk) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | OAuth client (Google Cloud Console, tipe Web) dengan Drive API aktif |
| `GOOGLE_REFRESH_TOKEN` | Refresh token akun pemilik folder, scope `https://www.googleapis.com/auth/drive` |

Catatan: scope `drive.file` tidak cukup karena folder induk dibuat di luar aplikasi. Service account
tidak dipakai karena tidak punya kuota di My Drive pribadi. Refresh token bisa diambil lewat
OAuth 2.0 Playground (centang "Use your own OAuth credentials"). Selama app OAuth berstatus
"Testing", refresh token kedaluwarsa 7 hari; ubah ke "In production" supaya awet.
Sesi LDR sementara tetap di Vercel Blob; hanya strip jadi yang masuk Drive.

Opsional: isi env `NEXT_PUBLIC_SITE_URL` (mis. `https://fotoin.vercel.app`, tanpa `/` di akhir) supaya link LDR
yang dibagikan selalu memakai domain production, bukan URL preview/branch yang diproteksi login Vercel.
Env ini dibaca saat build, jadi perlu redeploy setelah mengubahnya.
