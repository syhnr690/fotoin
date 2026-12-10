import { ambilSesi, simpanKanan } from '@/lib/ldrStore';
import { fotoValid } from '@/lib/ldrValid';

const tidakAda = () => Response.json({ pesan: 'Link tidak ditemukan atau sudah kedaluwarsa' }, { status: 404 });

export async function GET(_req, { params }) {
  const { kode } = await params;
  const s = await ambilSesi(kode);
  if (!s) return tidakAda();
  return Response.json({ kiri: s.kiri, frame: s.frame || 'klasik', kanan: s.kanan, kedaluwarsa: s.kedaluwarsa });
}

// Pasangan mengirim foto sisi kanan.
export async function POST(req, { params }) {
  const { kode } = await params;
  const body = await req.json().catch(() => null);
  if (!fotoValid(body?.photos)) return Response.json({ pesan: 'Foto tidak valid' }, { status: 400 });
  try {
    const hasil = await simpanKanan(kode, body.photos);
    if (!hasil) return tidakAda();
    if (hasil === 'sudah') return Response.json({ pesan: 'Sisi kanan sudah diisi' }, { status: 409 });
    return Response.json({ ok: true });
  } catch (e) {
    console.error('ldr: gagal simpan kanan', e);
    return Response.json({ pesan: 'Gagal menyimpan, coba lagi', detail: String(e?.message ?? e).slice(0, 200) }, { status: 500 });
  }
}
