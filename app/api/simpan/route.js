import { simpanStrip, pakaiDrive, GalatSimpan } from '@/lib/drive';
import { DRIVE_FOLDER_URL } from '@/lib/config';

const MAKS = 4_000_000; // batas body Vercel 4,5 MB

export async function GET() {
  return Response.json({ serverDrive: pakaiDrive, parentUrl: DRIVE_FOLDER_URL });
}

// Terima strip PNG + nickname + PIN, simpan ke folder nickname di Google Drive.
export async function POST(req) {
  let form;
  try { form = await req.formData(); } catch { return Response.json({ pesan: 'Data tidak valid' }, { status: 400 }); }
  const file = form.get('file');
  if (!file || typeof file === 'string' || file.type !== 'image/png') return Response.json({ pesan: 'File harus PNG' }, { status: 400 });
  if (file.size > MAKS) return Response.json({ pesan: 'File terlalu besar' }, { status: 413 });
  const isi = Buffer.from(await file.arrayBuffer());
  if (isi.subarray(0, 4).toString('hex') !== '89504e47') return Response.json({ pesan: 'File harus PNG' }, { status: 400 });

  const authHeader = req.headers.get('authorization') || '';
  const bearerMatch = authHeader.match(/^Bearer\s+([^\s]+)$/i);
  const bearerToken = bearerMatch ? bearerMatch[1] : null;

  try {
    const hasil = await simpanStrip({ nickname: form.get('nickname'), pin: form.get('pin'), isi, bearerToken });
    return Response.json({ ok: true, ...hasil });
  } catch (e) {
    if (e instanceof GalatSimpan) return Response.json({ pesan: e.message }, { status: e.status });
    console.error('simpan: gagal', e);
    return Response.json({ pesan: 'Gagal menyimpan, coba lagi', detail: String(e?.message ?? e).slice(0, 200) }, { status: 500 });
  }
}
