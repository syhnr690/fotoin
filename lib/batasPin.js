// Batasi percobaan PIN salah per nickname: MAKS kali per JENDELA_MENIT.
// Di Vercel disimpan di Blob (bersama antar instance); lokal di memori proses.
import { put, get, del } from '@vercel/blob';

const MAKS = 5;
const JENDELA_MS = 15 * 60_000;
const pakaiBlob = !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const memori = new Map();

const kunci = (nick) => `limit/${Buffer.from(nick).toString('hex')}.json`;

async function baca(nick) {
  let d = null;
  if (pakaiBlob) {
    try {
      const r = await get(kunci(nick), { access: 'private' });
      if (r?.statusCode === 200) d = JSON.parse(await new Response(r.stream).text());
    } catch {}
  } else d = memori.get(nick) ?? null;
  return d && Date.now() - d.mulai < JENDELA_MS ? d : null;
}

async function tulis(nick, d) {
  if (pakaiBlob) await put(kunci(nick), JSON.stringify(d), { access: 'private', contentType: 'application/json', allowOverwrite: true, addRandomSuffix: false });
  else memori.set(nick, d);
}

// Menit tersisa kalau diblokir, 0 kalau boleh coba.
export async function menitBlokir(nick) {
  const d = await baca(nick);
  if (!d || d.gagal < MAKS) return 0;
  return Math.ceil((d.mulai + JENDELA_MS - Date.now()) / 60_000);
}

export async function catatGagal(nick) {
  const d = await baca(nick);
  await tulis(nick, { gagal: (d?.gagal ?? 0) + 1, mulai: d?.mulai ?? Date.now() });
}

export async function resetGagal(nick) {
  if (pakaiBlob) await del(kunci(nick)).catch(() => {});
  else memori.delete(nick);
}
