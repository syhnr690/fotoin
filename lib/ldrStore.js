// Penyimpanan sesi LDR (server saja). Di Vercel: Vercel Blob (private).
// Di lokal tanpa BLOB_READ_WRITE_TOKEN: file di folder .ldr-data (diabaikan git).
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomInt } from 'node:crypto';
import { put, get, del } from '@vercel/blob';
import { MASA_LINK_JAM } from '@/lib/config';

const pakaiBlob = !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
// Di Vercel filesystem read-only: tanpa token Blob, LDR pasti gagal. Beri galat yang jelas di log.
function pastikanPenyimpanan() {
  if (!pakaiBlob && process.env.VERCEL) {
    throw new Error('Blob belum terhubung (BLOB_STORE_ID atau BLOB_READ_WRITE_TOKEN kosong): hubungkan Vercel Blob (private) ke project ini, lalu redeploy.');
  }
}
const FOLDER = path.join(process.cwd(), '.ldr-data');
const HURUF = 'abcdefghjkmnpqrstuvwxyz23456789'; // tanpa huruf/angka yang mirip
export const KODE_RE = /^[a-z2-9]{8}$/;

export function buatKode() {
  return Array.from({ length: 8 }, () => HURUF[randomInt(HURUF.length)]).join('');
}

async function baca(kode) {
  pastikanPenyimpanan();
  if (pakaiBlob) {
    const r = await get(`ldr/${kode}.json`, { access: 'private' });
    if (!r || r.statusCode !== 200) return null;
    return JSON.parse(await new Response(r.stream).text());
  }
  try { return JSON.parse(await fs.readFile(path.join(FOLDER, `${kode}.json`), 'utf8')); } catch { return null; }
}

async function tulis(kode, data) {
  pastikanPenyimpanan();
  const isi = JSON.stringify(data);
  if (pakaiBlob) {
    await put(`ldr/${kode}.json`, isi, { access: 'private', contentType: 'application/json', allowOverwrite: true, addRandomSuffix: false });
    return;
  }
  await fs.mkdir(FOLDER, { recursive: true });
  await fs.writeFile(path.join(FOLDER, `${kode}.json`), isi);
}

async function hapus(kode) {
  if (pakaiBlob) await del(`ldr/${kode}.json`).catch(() => {});
  else await fs.rm(path.join(FOLDER, `${kode}.json`), { force: true });
}

// Kembalikan sesi, atau null kalau tidak ada / sudah kedaluwarsa.
export async function ambilSesi(kode) {
  if (!KODE_RE.test(kode)) return null;
  const s = await baca(kode);
  if (!s) return null;
  if (Date.now() > s.kedaluwarsa) { await hapus(kode); return null; }
  return s;
}

export async function buatSesi(kiri, frame) {
  const kode = buatKode();
  const sekarang = Date.now();
  await tulis(kode, { kiri, frame, kanan: null, dibuat: sekarang, kedaluwarsa: sekarang + MASA_LINK_JAM * 3600_000 });
  return kode;
}

export async function simpanKanan(kode, kanan) {
  const s = await ambilSesi(kode);
  if (!s) return null;
  if (s.kanan) return 'sudah';
  await tulis(kode, { ...s, kanan });
  return 'ok';
}
