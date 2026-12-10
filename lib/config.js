// Ubah ke true untuk mengaktifkan lagi pembayaran frame premium (butuh TAHAP 3).
export const PEMBAYARAN_AKTIF = false;
export const HARGA = 'Rp5.000';
export const MASA_LINK_JAM = 24;
export const MASA_LINK = `${MASA_LINK_JAM} jam`;
export const KEBIJAKAN_FOTO =
  'Mode langsung: fotomu hanya ada di tab browser ini dan tidak dikirim ke server. Hilang saat tab ditutup. ' +
  `Mode LDR: foto sisimu dikirim ke server supaya pasanganmu bisa melengkapinya. Link hanya bisa dibuka ${MASA_LINK}, setelah itu tidak bisa diakses lagi. ` +
  'Simpan ke folder: strip hanya disimpan ke Google Drive milik pengelola Fotoin kalau kamu menekan Simpan, di folder sesuai nickname-mu. ' +
  'PIN disimpan dalam bentuk hash, bukan teks asli, dan tidak bisa direset. Pengelola dapat melihat isi folder. Mau foto dihapus? Hubungi pengelola di WhatsApp 085710966005 dengan menyebut nickname-mu.';

// Alamat tetap untuk link yang dibagikan (mis. https://fotoin.vercel.app), tanpa garis miring di akhir.
// Kosong = pakai alamat halaman yang sedang dibuka. Diisi lewat env NEXT_PUBLIC_SITE_URL (butuh redeploy).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
