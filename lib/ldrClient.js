// Pemanggil API LDR dari browser.
async function kirim(url, photos) {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ photos }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.pesan || 'Terjadi kesalahan');
  return d;
}
export const kirimKiri = (photos) => kirim('/api/ldr', photos);
export const kirimKanan = (kode, photos) => kirim(`/api/ldr/${kode}`, photos);
export async function ambilSesi(kode) {
  const r = await fetch(`/api/ldr/${kode}`, { cache: 'no-store' });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Gagal memuat');
  return r.json();
}
