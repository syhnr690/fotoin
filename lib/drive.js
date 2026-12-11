// Penyimpanan strip jadi ke Google Drive (server saja).
// Tiap nickname = satu subfolder di dalam folder induk. PIN (hash) disimpan di properti folder.
// Bisa memakai token Bearer dari login Google pengguna ATAU env refresh token pengelola.
// Tanpa keduanya (lokal), file ditulis ke folder .simpan-data (diabaikan git).
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { menitBlokir, catatGagal, resetGagal } from '@/lib/batasPin';
import { DRIVE_FOLDER_ID } from '@/lib/config';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN, GOOGLE_DRIVE_FOLDER_ID } = process.env;
const FOLDER_ID = (GOOGLE_DRIVE_FOLDER_ID || DRIVE_FOLDER_ID).trim();
export const pakaiDrive = !!(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET && GOOGLE_REFRESH_TOKEN && FOLDER_ID);
const LOKAL = path.join(process.cwd(), '.simpan-data');

export class GalatSimpan extends Error {
  constructor(pesan, status = 400) { super(pesan); this.status = status; }
}

export function rapikanNick(nick) {
  const n = String(nick ?? '').trim().replace(/\s+/g, ' ');
  if (!/^[A-Za-z0-9 _-]{3,20}$/.test(n)) throw new GalatSimpan('Nickname 3-20 karakter: huruf, angka, spasi, _ atau -');
  return n.toLowerCase();
}
export function cekPin(pin) {
  if (!/^\d{4,6}$/.test(String(pin ?? ''))) throw new GalatSimpan('PIN harus 4-6 angka');
  return String(pin);
}

function hashPin(pin) {
  const garam = randomBytes(16).toString('hex');
  return `${garam}:${scryptSync(pin, garam, 32).toString('hex')}`;
}
function pinCocok(pin, simpanan) {
  const [garam, h] = String(simpanan ?? '').split(':');
  if (!garam || !h) return false;
  const a = Buffer.from(scryptSync(pin, garam, 32).toString('hex'));
  const b = Buffer.from(h);
  return a.length === b.length && timingSafeEqual(a, b);
}
const SALAH_PIN = () => new GalatSimpan('Nickname sudah dipakai dan PIN tidak cocok', 403);

// Cek PIN dengan pembatasan percobaan. Lempar galat kalau diblokir atau salah.
async function periksaPin(nick, pin, tersimpan) {
  const m = await menitBlokir(nick);
  if (m > 0) throw new GalatSimpan(`Terlalu banyak percobaan salah. Coba lagi ${m} menit lagi.`, 429);
  if (!pinCocok(pin, tersimpan)) { await catatGagal(nick); throw SALAH_PIN(); }
  await resetGagal(nick);
}

// ---------- Google Drive ----------
let token = { nilai: null, habis: 0 };
async function aksesToken() {
  if (token.nilai && Date.now() < token.habis - 60_000) return token.nilai;
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, client_secret: GOOGLE_CLIENT_SECRET, refresh_token: GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }),
  });
  const d = await r.json();
  if (!r.ok) throw new Error(`Google OAuth gagal: ${d.error_description || d.error}`);
  token = { nilai: d.access_token, habis: Date.now() + d.expires_in * 1000 };
  return token.nilai;
}

async function drive(url, opsi = {}, bearerToken = null) {
  const accessToken = bearerToken || await aksesToken();
  const r = await fetch(url, { ...opsi, headers: { authorization: `Bearer ${accessToken}`, ...opsi.headers } });
  if (!r.ok) {
    const teks = (await r.text()).slice(0, 200);
    if (bearerToken && r.status === 401) throw new GalatSimpan('Sesi Google habis, silakan hubungkan ulang Google Drive.', 401);
    if (bearerToken && (r.status === 403 || r.status === 404)) {
      throw new GalatSimpan('Akun Google ini belum punya izin tulis di folder Google Drive tersebut. Pastikan folder dibagikan sebagai Editor atau masuk dengan akun pemilik folder.', 403);
    }
    throw new Error(`Drive ${r.status}: ${teks}`);
  }
  return r.json();
}
const q = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

async function cariFolder(nama, bearerToken = null) {
  const kueri = `name='${q(nama)}' and '${q(FOLDER_ID)}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`;
  const d = await drive(
    `https://www.googleapis.com/drive/v3/files?${new URLSearchParams({ q: kueri, fields: 'files(id,appProperties,webViewLink)', pageSize: '1', supportsAllDrives: 'true', includeItemsFromAllDrives: 'true' })}`,
    {},
    bearerToken
  );
  return d.files[0] ?? null;
}

async function buatFolder(nama, pin, bearerToken = null) {
  return drive(
    'https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id,webViewLink',
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: nama, mimeType: 'application/vnd.google-apps.folder', parents: [FOLDER_ID], appProperties: { pin: hashPin(pin) } }),
    },
    bearerToken
  );
}

async function unggah(folderId, namaFile, isi, tipe, bearerToken = null) {
  const batas = `fotoin${randomBytes(8).toString('hex')}`;
  const meta = JSON.stringify({ name: namaFile, parents: [folderId] });
  const badan = Buffer.concat([
    Buffer.from(`--${batas}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${batas}\r\nContent-Type: ${tipe}\r\n\r\n`),
    isi,
    Buffer.from(`\r\n--${batas}--`),
  ]);
  return drive(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink',
    { method: 'POST', headers: { 'content-type': `multipart/related; boundary=${batas}` }, body: badan },
    bearerToken
  );
}

// ---------- Fallback lokal ----------
async function simpanLokal(nick, pin, namaFile, isi) {
  const dir = path.join(LOKAL, nick.replace(/ /g, '_'));
  const fPin = path.join(dir, '.pin');
  let ada = null;
  try { ada = await fs.readFile(fPin, 'utf8'); } catch {}
  if (ada !== null) await periksaPin(nick, pin, ada);
  await fs.mkdir(dir, { recursive: true });
  if (ada === null) await fs.writeFile(fPin, hashPin(pin));
  await fs.writeFile(path.join(dir, namaFile), isi);
}

// ---------- Publik ----------
export async function simpanStrip({ nickname, pin, isi, bearerToken = null }) {
  const nick = rapikanNick(nickname);
  const kodePin = cekPin(pin);
  const stempel = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const namaFile = `fotoin-${stempel}-${randomBytes(2).toString('hex')}.png`;

  if (!bearerToken && !pakaiDrive && process.env.VERCEL) {
    const kurang = ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REFRESH_TOKEN'].filter((k) => !process.env[k]);
    console.error(`simpan: env Google belum lengkap, kosong: ${kurang.join(', ')}`);
    throw new GalatSimpan('Penyimpanan folder belum diaktifkan oleh pengelola.', 503);
  }
  if (!bearerToken && !pakaiDrive) {
    await simpanLokal(nick, kodePin, namaFile, isi);
    return { nick, namaFile, mode: 'lokal', parentUrl: `https://drive.google.com/drive/folders/${FOLDER_ID}` };
  }

  let folder = await cariFolder(nick, bearerToken);
  if (folder) {
    await periksaPin(nick, kodePin, folder.appProperties?.pin);
  } else {
    folder = await buatFolder(nick, kodePin, bearerToken);
  }
  const hasil = await unggah(folder.id, namaFile, isi, 'image/png', bearerToken);
  return {
    nick,
    namaFile,
    mode: 'drive',
    folderId: folder.id,
    folderUrl: folder.webViewLink || `https://drive.google.com/drive/folders/${folder.id}`,
    fileId: hasil.id,
    fileUrl: hasil.webViewLink || `https://drive.google.com/file/d/${hasil.id}/view`,
    parentUrl: `https://drive.google.com/drive/folders/${FOLDER_ID}`,
  };
}
