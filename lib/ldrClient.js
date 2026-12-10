// Pemanggil API LDR dari browser.
async function kirim(url, photos, frame) {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ photos, frame }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${d.pesan || 'Terjadi kesalahan'}${d.detail ? ` [${d.detail}]` : ''}`);
  return d;
}
export const kirimKiri = (photos, frame) => kirim('/api/ldr', photos, frame);
export const kirimKanan = (kode, photos) => kirim(`/api/ldr/${kode}`, photos);
export async function ambilSesi(kode) {
  const r = await fetch(`/api/ldr/${kode}`, { cache: 'no-store' });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Gagal memuat');
  return r.json();
}
