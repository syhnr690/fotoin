const MAKS = 4_000_000;
const PREFIX = 'data:image/png;base64,';

function rapikanNama(raw) {
  const bersih = String(raw ?? 'fotoin.png')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '');
  if (!bersih || bersih.startsWith('.')) return 'fotoin.png';
  return bersih.endsWith('.png') ? bersih.slice(0, 64) : `${bersih.slice(0, 60)}.png`;
}

// Terima PNG data URL dari form POST dan balas dengan header attachment agar browser langsung mengunduh tanpa buka tab baru.
export async function POST(req) {
  let form;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ pesan: 'Data tidak valid' }, { status: 400 });
  }

  const rawImage = String(form.get('image') ?? '');
  if (!rawImage.startsWith(PREFIX)) {
    return Response.json({ pesan: 'Format gambar harus PNG' }, { status: 400 });
  }

  const b64 = rawImage.slice(PREFIX.length);
  if (!b64 || b64.length > MAKS * 1.4) {
    return Response.json({ pesan: 'File terlalu besar' }, { status: 413 });
  }

  const buf = Buffer.from(b64, 'base64');
  if (buf.length === 0 || buf.length > MAKS || buf.subarray(0, 4).toString('hex') !== '89504e47') {
    return Response.json({ pesan: 'File harus PNG yang valid' }, { status: 400 });
  }

  const filename = rapikanNama(form.get('filename'));
  return new Response(buf, {
    status: 200,
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': String(buf.length),
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
