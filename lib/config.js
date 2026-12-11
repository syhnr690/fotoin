export const TAGLINE = 'anywhere, anytime, fotoin the moment.';
// Ubah ke true untuk mengaktifkan lagi pembayaran frame premium (butuh TAHAP 3).
export const PEMBAYARAN_AKTIF = false;
export const HARGA = 'Rp5.000';
export const MASA_LINK_JAM = 24;
export const MASA_LINK = `${MASA_LINK_JAM} jam`;
// Kebijakan penyimpanan foto, ditampilkan sebagai daftar di beranda. Sesuaikan kalau cara kerja app berubah.
export const KONTAK_WA = '085710966005';
export const KEBIJAKAN_FOTO = [
  { judul: 'Mode langsung', isi: 'Fotomu hanya ada di tab browser ini dan tidak dikirim ke server. Foto hilang saat tab ditutup.' },
  { judul: 'Mode LDR', isi: `Foto sisimu dikirim ke server supaya pasanganmu bisa melengkapinya. Link hanya bisa dibuka ${MASA_LINK}, setelah itu tidak bisa diakses lagi. Siapa pun yang punya link bisa melihat fotomu selama link berlaku, jadi bagikan hanya ke pasanganmu.` },
  { judul: 'Simpan ke folder', isi: 'Strip hanya disimpan ke Google Drive pengelola kalau kamu menekan Simpan, di folder sesuai nickname-mu. PIN disimpan dalam bentuk hash, bukan teks asli, dan tidak bisa direset. Pengelola dapat melihat isi folder.' },
  { judul: 'Hapus foto', isi: `Hubungi pengelola di WhatsApp ${KONTAK_WA} dan sebutkan nickname-mu.` },
];

// Alamat tetap untuk link yang dibagikan (mis. https://fotoin.vercel.app), tanpa garis miring di akhir.
// Kosong = pakai alamat halaman yang sedang dibuka. Diisi lewat env NEXT_PUBLIC_SITE_URL (butuh redeploy).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');

export const DRIVE_FOLDER_ID = '1GNuXAFnDuWyoUQGcqNe6aEI_TmCR_BDP';
export const DRIVE_FOLDER_URL = `https://drive.google.com/drive/folders/${DRIVE_FOLDER_ID}`;

