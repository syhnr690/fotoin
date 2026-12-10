import { buatSesi } from '@/lib/ldrStore';
import { fotoValid, frameValid } from '@/lib/ldrValid';

// Simpan foto sisi kiri, buat kode acak, masa berlaku diatur di lib/config.js.
export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!fotoValid(body?.photos)) return Response.json({ pesan: 'Foto tidak valid' }, { status: 400 });
  if (!frameValid(body?.frame)) return Response.json({ pesan: 'Frame tidak valid' }, { status: 400 });
  try {
    return Response.json({ kode: await buatSesi(body.photos, body.frame) });
  } catch (e) {
    console.error('ldr: gagal simpan', e);
    return Response.json({ pesan: 'Gagal menyimpan, coba lagi', detail: String(e?.message ?? e).slice(0, 200) }, { status: 500 });
  }
}
