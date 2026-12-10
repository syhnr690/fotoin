import { buatSesi } from '@/lib/ldrStore';
import { fotoValid } from '@/lib/ldrValid';

// Simpan foto sisi kiri, buat kode acak, masa berlaku diatur di lib/config.js.
export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!fotoValid(body?.photos)) return Response.json({ pesan: 'Foto tidak valid' }, { status: 400 });
  try {
    return Response.json({ kode: await buatSesi(body.photos) });
  } catch (e) {
    console.error('ldr: gagal simpan', e);
    return Response.json({ pesan: 'Gagal menyimpan, coba lagi' }, { status: 500 });
  }
}
