// Foto disimpan di tab browser ini saja (sessionStorage), tidak dikirim ke mana pun.
const KEY = 'fotoin';
const KOSONG = { photos: [], frame: 'klasik', filter: 'Normal', stickers: ['Bintang', 'Hati'], caption: 'bestie day' };
let memori = null;

export function load() {
  if (memori) return memori;
  try {
    memori = { ...KOSONG, ...JSON.parse(sessionStorage.getItem(KEY) || '{}') };
  } catch {
    memori = { ...KOSONG };
  }
  return memori;
}

export function save(patch) {
  memori = { ...load(), ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(memori));
  } catch {
    // penyimpanan penuh atau diblokir: tetap jalan dari memori
  }
  return memori;
}
