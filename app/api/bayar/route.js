// TAHAP 3: buat QRIS dinamis lewat payment gateway dan terima webhook "lunas".
// Kunci rahasia hanya dibaca di sini (server), jangan pernah di komponen.
export function POST() {
  return Response.json({ pesan: 'Pembayaran belum aktif' }, { status: 501 });
}
