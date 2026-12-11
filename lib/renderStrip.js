import { getFrame } from './frames';
import { TAGLINE } from './config';

// Satu fungsi untuk preview, unduh, dan cetak, jadi hasilnya selalu sama persis.
const INK = '#17131F';
const W = 600;
const PAD = 28;
const GAP = 20;
const BRAND = 104; // tinggi blok logo + tagline di bawah strip
const KORAL = '#FF6B57';

const muat = (src) =>
  new Promise((ok, gagal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = gagal;
    img.src = src;
  });

// Filter dihitung per piksel karena ctx.filter belum didukung semua browser (mis. Safari).
function pakaiFilter(ctx, x, y, w, h, filter) {
  if (filter === 'Normal') return;
  const data = ctx.getImageData(x, y, w, h);
  const p = data.data;
  for (let i = 0; i < p.length; i += 4) {
    let r = p[i], g = p[i + 1], b = p[i + 2];
    const abu = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (filter === 'Hitam putih') r = g = b = abu;
    else if (filter === 'Hangat') {
      r = r * 0.7 + 0.5 * (0.393 * r + 0.769 * g + 0.189 * b);
      g = g * 0.7 + 0.5 * (0.349 * r + 0.686 * g + 0.168 * b);
      b = b * 0.65 + 0.5 * (0.272 * r + 0.534 * g + 0.131 * b);
    } else {
      r = (abu + (r - abu) * 1.4) * 1.08;
      g = (abu + (g - abu) * 1.4) * 1.08;
      b = (abu + (b - abu) * 1.4) * 1.08;
    }
    p[i] = r; p[i + 1] = g; p[i + 2] = b;
  }
  ctx.putImageData(data, x, y);
}

// Gambar memenuhi kotak tanpa gepeng (dipotong di tepi).
function isi(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.width, h / img.height);
  const sw = w / s, sh = h / s;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

function kotak(ctx, x, y, w, h, { fill, stroke, tebal = 4, radius = 0 } = {}) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = tebal; ctx.stroke(); }
}

function tulis(ctx, teks, y, { font, warna = INK, maks = W - PAD * 3, x = W / 2 }) {
  ctx.font = font;
  ctx.fillStyle = warna;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(teks, x, y, maks);
}

const BENTUK = {
  Bintang: ['M24 4l6 13 14 2-10 10 3 15-13-7-13 7 3-15L4 19l14-2z', '#FFD84D'],
  Hati: ['M24 42C-6 22 12-4 24 13 36-4 54 22 24 42z', '#FF6B57'],
  Kilau: ['M24 2c3 15 7 19 22 22-15 3-19 7-22 22-3-15-7-19-22-22 15-3 19-7 22-22z', '#FFFFFF'],
};

function stiker(ctx, nama, x, y) {
  const [d, warna] = BENTUK[nama];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(2.2, 2.2);
  const path = new Path2D(d);
  ctx.fillStyle = warna;
  ctx.fill(path);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke(path);
  ctx.restore();
}

// Ukuran dan posisi slot foto. Dipakai renderStrip dan kamera kolase, supaya video pas di slot.
export function geometri({ frame, jumlah, dua }) {
  const f = getFrame(frame);
  const atas = f.premium ? 120 : PAD;
  const bawah = (f.id === 'struk' ? 190 : 120) + BRAND;
  const lebarFoto = W - PAD * 2;
  const lebar = dua ? (lebarFoto - 8) / 2 : lebarFoto;
  const tinggi = dua ? Math.round(lebar * 0.9) : Math.round(lebarFoto * 0.75);
  const H = atas + jumlah * tinggi + (jumlah - 1) * GAP + bawah;
  const slot = (sisi, i) => ({ x: PAD + (dua && sisi === 'kanan' ? lebar + 8 : 0), y: atas + i * (tinggi + GAP), w: lebar, h: tinggi });
  return { W, H, atas, bawah, lebarFoto, tinggiFoto: tinggi, slot };
}

// next/font memberi nama font yang di-hash, jadi namanya dibaca dari CSS variable di <html>.
let HEAD = "'Bricolage Grotesque', sans-serif";
let MONO = "'Space Mono', monospace";
let SCRIPT = "'Dancing Script', cursive";
const fam = (v, cadangan) => (typeof document !== 'undefined' && getComputedStyle(document.documentElement).getPropertyValue(v).trim()) || cadangan;

// Logo "fotoin." (titik koral) dan tagline di dasar strip, selalu di dalam kanvas.
function merek(ctx, H, { teks, titik, panel }) {
  if (panel) { ctx.fillStyle = panel; ctx.fillRect(0, H - BRAND, W, BRAND); } // tutup motif frame di belakang teks
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `800 40px ${HEAD}`;
  const lebarNama = ctx.measureText('fotoin').width;
  const lebarTitik = ctx.measureText('.').width;
  const x = (W - lebarNama - lebarTitik) / 2;
  const yLogo = H - BRAND + 34;
  ctx.fillStyle = teks;
  ctx.fillText('fotoin', x, yLogo);
  ctx.fillStyle = titik;
  ctx.fillText('.', x + lebarNama, yLogo);
  // tagline: kecilkan font sampai muat di lebar strip, supaya tidak kepotong
  let ukuran = 20;
  const maks = W - PAD * 2;
  ctx.textAlign = 'center';
  ctx.fillStyle = teks;
  do { ctx.font = `700 ${ukuran}px ${HEAD}`; ukuran -= 1; } while (ctx.measureText(TAGLINE).width > maks && ukuran > 10);
  ctx.fillText(TAGLINE, W / 2, H - 28);
}

export async function renderStrip(canvas, { photos, partner, frame, filter, stickers, caption, watermark }) {
  const f = getFrame(frame);
  HEAD = fam('--font-bricolage', HEAD);
  MONO = fam('--font-mono', MONO);
  SCRIPT = fam('--font-script', SCRIPT);
  await Promise.all(
    [`800 40px ${HEAD}`, `700 20px ${HEAD}`, `700 30px ${MONO}`, `400 24px ${MONO}`, `700 44px ${SCRIPT}`].map((x) => document.fonts.load(x).catch(() => {}))
  );
  // photos / partner boleh berisi null (slot belum difoto)
  const kiri = await Promise.all(photos.map((s) => (s ? muat(s) : null)));
  const kanan = partner ? await Promise.all(partner.map((s) => (s ? muat(s) : null))) : null;

  const { atas, bawah, lebarFoto, tinggiFoto, H } = geometri({ frame, jumlah: kiri.length, dua: !!kanan });

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // latar
  const latar = { neobrutal: '#FFD84D', nusantara: '#1F5C3A', retro: '#3F7A70', struk: '#ECECEC' }[f.id] || f.warna;
  kotak(ctx, 0, 0, W, H, { fill: latar });
  if (f.id === 'nusantara') {
    ctx.fillStyle = '#E89AB0';
    for (let x = 40; x < W; x += 52) ctx.fillRect(x, 0, 8, H);
  }

  // kepala
  if (f.id === 'neobrutal') {
    kotak(ctx, PAD, 28, lebarFoto, 66, { fill: '#fff', stroke: INK });
    tulis(ctx, 'fotoin.', 62, { font: `800 40px ${HEAD}` });
  } else if (f.id === 'nusantara') {
    ctx.beginPath();
    ctx.ellipse(W / 2, 60, 130, 40, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FDF1D6'; ctx.fill();
    ctx.strokeStyle = '#D9A441'; ctx.lineWidth = 7; ctx.stroke();
    tulis(ctx, 'fotoin', 62, { font: `800 40px ${HEAD}`, warna: '#1F5C3A' });
  } else if (f.id === 'retro') {
    ctx.fillStyle = '#F6EAD0';
    for (let x = 0; x < W; x += 30) { ctx.fillRect(x, 0, 15, 15); ctx.fillRect(x + 15, 15, 15, 15); }
    kotak(ctx, W / 2 - 110, 42, 220, 62, { fill: '#C8402F', stroke: '#F6EAD0', radius: 31 });
    tulis(ctx, 'fotoin', 74, { font: `800 38px ${HEAD}`, warna: '#fff' });
  } else if (f.id === 'struk') {
    tulis(ctx, 'fotoin', 48, { font: `700 44px ${MONO}`, warna: '#141414' });
    tulis(ctx, 'STRUK KENANGAN', 90, { font: `400 24px ${MONO}`, warna: '#141414' });
  }

  // foto
  kiri.forEach((img, i) => {
    const y = atas + i * (tinggiFoto + GAP);
    if (kanan) {
      const lebar = (lebarFoto - 8) / 2;
      if (img) isi(ctx, img, PAD, y, lebar, tinggiFoto);
      else kotak(ctx, PAD, y, lebar, tinggiFoto, { fill: '#fff' });
      if (kanan[i]) isi(ctx, kanan[i], PAD + lebar + 8, y, lebar, tinggiFoto);
      else kotak(ctx, PAD + lebar + 8, y, lebar, tinggiFoto, { fill: '#fff' });
    } else {
      if (img) isi(ctx, img, PAD, y, lebarFoto, tinggiFoto);
      else kotak(ctx, PAD, y, lebarFoto, tinggiFoto, { fill: '#fff' });
    }
    pakaiFilter(ctx, PAD, y, lebarFoto, tinggiFoto, filter);
    if (f.id === 'neobrutal') {
      kotak(ctx, PAD, y, lebarFoto, tinggiFoto, { stroke: '#fff', tebal: 14 });
      kotak(ctx, PAD - 8, y - 8, lebarFoto + 16, tinggiFoto + 16, { stroke: INK });
    } else if (f.id === 'nusantara') {
      kotak(ctx, PAD, y, lebarFoto, tinggiFoto, { stroke: '#D9A441', tebal: 10 });
    } else if (f.id === 'retro') {
      kotak(ctx, PAD, y, lebarFoto, tinggiFoto, { stroke: '#C8402F', tebal: 12 });
      kotak(ctx, PAD - 8, y - 8, lebarFoto + 16, tinggiFoto + 16, { stroke: '#F2C14E' });
    } else if (f.id !== 'struk') {
      kotak(ctx, PAD, y, lebarFoto, tinggiFoto, { stroke: INK });
    }
  });

  // kaki
  const y = H - bawah + 62;
  if (f.id === 'neobrutal') {
    kotak(ctx, PAD, y - 36, lebarFoto, 70, { fill: '#FF6B57', stroke: INK });
    tulis(ctx, caption, y + 1, { font: `800 38px ${HEAD}` });
  } else if (f.id === 'nusantara') {
    kotak(ctx, PAD, y - 36, lebarFoto, 72, { fill: '#1F5C3A', radius: 36 });
    tulis(ctx, caption, y, { font: `700 44px ${SCRIPT}`, warna: '#FDF1D6' });
  } else if (f.id === 'retro') {
    kotak(ctx, PAD, y - 34, lebarFoto, 68, { fill: '#F2C14E', radius: 34 });
    tulis(ctx, caption, y + 1, { font: `800 36px ${HEAD}`, warna: '#1F3F3A' });
  } else if (f.id === 'struk') {
    tulis(ctx, caption, y - 18, { font: `700 32px ${MONO}`, warna: '#141414' });
    ctx.fillStyle = '#141414';
    for (let x = PAD, i = 0; x < W - PAD; i++) { const l = [4, 8, 5][i % 3]; ctx.fillRect(x, y + 20, l, 50); x += l + 5; }
    tulis(ctx, 'terima kasih sudah mampir', y + 98, { font: `400 22px ${MONO}`, warna: '#141414' });
  } else {
    tulis(ctx, caption, y, { font: `800 42px ${HEAD}` });
  }

  const gelap = f.id === 'nusantara' || f.id === 'retro';
  merek(ctx, H, { teks: gelap ? '#FFFFFF' : INK, titik: f.id === 'koral' ? '#FFFFFF' : KORAL, panel: f.id === 'nusantara' ? '#1F5C3A' : null });

  const posisi = { Bintang: [2, 2], Hati: [W - 106, H * 0.45], Kilau: [4, H - bawah - 70] };
  stickers.forEach((s) => stiker(ctx, s, ...posisi[s]));

  if (watermark) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.35);
    ctx.fillStyle = 'rgba(23,19,31,.75)';
    ctx.fillRect(-W, -45, W * 2, 90);
    tulis(ctx, 'CONTOH', 2, { font: `800 56px ${HEAD}`, warna: '#fff', x: 0 });
    ctx.restore();
  }
}
