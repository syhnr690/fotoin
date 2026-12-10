// Daftar frame. Tambah frame baru di sini, lalu gambar gayanya di renderStrip.js.
export const FRAMES = [
  { id: 'klasik', nama: 'Klasik', premium: false, warna: '#FFFFFF' },
  { id: 'lemon', nama: 'Lemon', premium: false, warna: '#FFD84D' },
  { id: 'ungu', nama: 'Ungu', premium: false, warna: '#B9B4FF' },
  { id: 'koral', nama: 'Koral', premium: false, warna: '#FF6B57' },
  { id: 'neobrutal', nama: 'Neobrutal', premium: true },
  { id: 'nusantara', nama: 'Nusantara', premium: true },
  { id: 'retro', nama: 'Retro', premium: true },
  { id: 'struk', nama: 'Struk', premium: true },
];
export const FILTERS = ['Normal', 'Hitam putih', 'Hangat', 'Cerah'];
export const STICKERS = ['Bintang', 'Hati', 'Kilau'];
export const getFrame = (id) => FRAMES.find((f) => f.id === id) || FRAMES[0];
