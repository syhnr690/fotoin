'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Pills from './Pills';
import Strip from './Strip';
import { MaskotMata } from './ToonMascot';
import { geometri } from '@/lib/renderStrip';

const tunggu = (ms) => new Promise((ok) => setTimeout(ok, ms));

const IKON_PUTAR = (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 7v4h-4" /><path d="M4 17v-4h4" />
    <path d="M18.5 11A7 7 0 0 0 6.2 8.2L4 13" /><path d="M5.5 13a7 7 0 0 0 12.3 2.8L20 11" />
  </svg>
);
const IKON_FLASH = (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M13 2 4.5 13.5H11L10 22l9.5-12H13z" />
  </svg>
);

// kolase (opsional): { frame, sisi: 'kiri' | 'kanan', lain: foto sisi pasangan atau null } untuk LDR (dua kolom),
// atau { frame } saja untuk Mode Langsung (satu kolom).
// Kalau diisi, preview kamera dipasang langsung di slot kolase frame, bukan di kotak terpisah.
export default function Camera({ jumlah, onSelesai, kolase }) {
  const video = useRef(null);
  const stream = useRef(null);
  const audio = useRef(null);
  const jalan = useRef(0);
  const facing = useRef('user'); // kamera yang sedang aktif: 'user' (depan) | 'environment' (belakang)
  const bisaTorch = useRef(false);
  const [status, setStatus] = useState('memuat'); // memuat | siap | gagal
  const [timer, setTimer] = useState(3);
  const [bip, setBip] = useState(true);
  const [hitung, setHitung] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [cermin, setCermin] = useState(true); // preview dan hasil foto dicermin hanya untuk kamera depan
  const [banyakKamera, setBanyakKamera] = useState(false);
  const [ganti, setGanti] = useState(false); // sedang memutar kamera
  const [flash, setFlash] = useState(false);
  const flashRef = useRef(false);
  const [layarPutih, setLayarPutih] = useState(false);

  const matikanStream = () => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  };

  // Buka kamera `arah`. Track lama dimatikan dulu supaya kamera tidak "terpakai" dua kali (iOS/Android).
  const bukaKamera = useCallback(async (arah) => {
    matikanStream();
    const s = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: arah }, width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false,
    });
    if (!video.current) { s.getTracks().forEach((t) => t.stop()); return false; }
    stream.current = s;
    video.current.srcObject = s;
    await video.current.play();
    const track = s.getVideoTracks()[0];
    // Pakai arah yang benar-benar didapat (perangkat tanpa kamera belakang tetap memberi kamera depan).
    const nyata = track.getSettings?.().facingMode;
    facing.current = nyata === 'environment' || nyata === 'user' ? nyata : arah;
    setCermin(facing.current === 'user');
    bisaTorch.current = !!track.getCapabilities?.().torch;
    try {
      const d = await navigator.mediaDevices.enumerateDevices();
      setBanyakKamera(d.filter((x) => x.kind === 'videoinput').length > 1);
    } catch {}
    return true;
  }, []);

  const buka = useCallback(async () => {
    setStatus('memuat');
    try {
      if (await bukaKamera(facing.current)) setStatus('siap');
    } catch {
      setStatus('gagal');
    }
  }, [bukaKamera]);

  useEffect(() => {
    buka();
    return () => {
      jalan.current++;
      matikanStream();
    };
  }, [buka]);

  async function putar() {
    if (ganti || sedang || status !== 'siap') return;
    const lama = facing.current;
    setGanti(true);
    try {
      await bukaKamera(lama === 'user' ? 'environment' : 'user');
    } catch {
      // gagal pindah: kembali ke kamera sebelumnya, foto yang sudah ada tidak disentuh
      try { await bukaKamera(lama); } catch { setStatus('gagal'); }
    } finally {
      setGanti(false);
    }
  }

  function bunyi() {
    if (!bip || !audio.current) return;
    const o = audio.current.createOscillator();
    o.frequency.value = 880;
    o.connect(audio.current.destination);
    o.start();
    o.stop(audio.current.currentTime + 0.12);
  }

  function ambil() {
    const v = video.current;
    const c = document.createElement('canvas');
    c.width = 800;
    c.height = 600;
    const ctx = c.getContext('2d');
    const s = Math.max(c.width / v.videoWidth, c.height / v.videoHeight);
    const sw = c.width / s, sh = c.height / s;
    if (facing.current === 'user') {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1); // sama seperti yang terlihat di layar (cermin), hanya untuk kamera depan
    }
    ctx.drawImage(v, (v.videoWidth - sw) / 2, (v.videoHeight - sh) / 2, sw, sh, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  }

  async function setTorch(hidup) {
    const track = stream.current?.getVideoTracks()[0];
    if (!track) return false;
    try { await track.applyConstraints({ advanced: [{ torch: hidup }] }); return true; } catch { return false; }
  }

  // Jepret dengan flash: torch kalau didukung, kalau tidak layar putih ~300 ms. Foto diambil saat flash menyala.
  async function ambilDenganFlash() {
    if (!flashRef.current) return ambil();
    if (bisaTorch.current && (await setTorch(true))) {
      try { await tunggu(250); return ambil(); } finally { await setTorch(false); }
    }
    setLayarPutih(true);
    try {
      await tunggu(150);
      const foto = ambil();
      await tunggu(150);
      return foto;
    } finally {
      setLayarPutih(false);
    }
  }

  async function mulai() {
    const nomor = ++jalan.current;
    const AC = window.AudioContext || window.webkitAudioContext;
    audio.current ||= AC ? new AC() : null;
    const hasil = [];
    setPhotos([]);
    for (let i = 0; i < jumlah; i++) {
      for (let t = timer; t > 0; t--) {
        setHitung(t);
        bunyi();
        await tunggu(1000);
        if (jalan.current !== nomor) return;
      }
      setHitung(null);
      const foto = await ambilDenganFlash();
      if (jalan.current !== nomor) return;
      hasil.push(foto);
      setPhotos([...hasil]);
      await tunggu(600);
      if (jalan.current !== nomor) return;
    }
    onSelesai(hasil);
  }

  function ulang() {
    jalan.current++;
    setHitung(null);
    setPhotos([]);
  }

  const sedang = hitung !== null || (photos.length > 0 && photos.length < jumlah);
  const kelasVideo = cermin ? 'cermin' : undefined;

  const kontrol = (
    <div className="kontrol">
      {banyakKamera && (
        <button type="button" className="bulat" aria-label="Putar kamera" disabled={status !== 'siap' || sedang || ganti} onClick={putar}>
          {IKON_PUTAR}
        </button>
      )}
      <button
        type="button"
        className={`bulat${flash ? ' aktif' : ''}`}
        aria-label={flash ? 'Matikan flash' : 'Nyalakan flash'}
        aria-pressed={flash}
        disabled={status !== 'siap' || sedang}
        onClick={() => { flashRef.current = !flash; setFlash(!flash); }}
      >
        {IKON_FLASH}
      </button>
    </div>
  );

  const info = (
    <>
      {status === 'memuat' && (
        <div className="info">
          <div className="hasil-kepala"><MaskotMata /></div>
          <strong>Menyalakan kamera…</strong>
        </div>
      )}
      {status === 'gagal' && (
        <div className="info" role="alert">
          <div className="hasil-kepala"><MaskotMata /></div>
          <strong>Kamera belum bisa dipakai</strong>
          <p>Izinkan Kamera di pengaturan situs, lalu coba lagi.</p>
          <button type="button" className="btn" onClick={buka}>Coba lagi</button>
        </div>
      )}
    </>
  );

  let tampilan;
  if (kolase) {
    const dua = !!kolase.sisi;
    const g = geometri({ frame: kolase.frame, jumlah, dua });
    const kosong = Array.from({ length: jumlah }, () => null);
    const milik = Array.from({ length: jumlah }, (_, i) => photos[i] ?? null);
    const lain = kolase.lain ?? kosong;
    const data = { frame: kolase.frame, filter: 'Normal', stickers: [], caption: '' };
    if (dua) {
      data.photos = kolase.sisi === 'kiri' ? milik : lain;
      data.partner = kolase.sisi === 'kiri' ? lain : milik;
    } else {
      data.photos = milik;
    }
    const aktif = Math.min(photos.length, jumlah - 1);
    const s = g.slot(kolase.sisi, aktif);
    const selesai = photos.length >= jumlah;
    const pos = { left: `${((s.x + 3) / g.W) * 100}%`, top: `${((s.y + 3) / g.H) * 100}%`, width: `${((s.w - 6) / g.W) * 100}%`, height: `${((s.h - 6) / g.H) * 100}%` };
    tampilan = (
      <div className="kolase">
        <Strip data={data} />
        <div className="kolase-slot" style={{ ...pos, display: selesai ? 'none' : 'block' }}>
          <video ref={video} className={kelasVideo} playsInline muted />
          {hitung !== null && <div className="hitung kecil" role="timer" aria-live="assertive">{hitung}</div>}
          {kontrol}
        </div>
        {info}
      </div>
    );
  } else {
    tampilan = (
      <>
        <div className="kamera">
          <video ref={video} className={kelasVideo} playsInline muted />
          {hitung !== null && <div className="hitung" role="timer" aria-live="assertive">{hitung}</div>}
          {status === 'siap' && <div className="nomor">Foto {Math.min(photos.length + 1, jumlah)} dari {jumlah}</div>}
          {kontrol}
          {info}
        </div>
        <div className="slot">
          {Array.from({ length: jumlah }, (_, i) =>
            photos[i] ? <img key={i} src={photos[i]} alt={`Foto ${i + 1}`} /> : <div key={i}>{i + 1}</div>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      {tampilan}
      {layarPutih && <div className="flash-layar" aria-hidden="true" />}
      {kolase && status === 'siap' && <p role="status"><strong>Foto {Math.min(photos.length + 1, jumlah)} dari {jumlah}</strong></p>}
      <div className="kartu lembut-peri kartu-bento">
        <div className="kartu-kepala mint">
          <span>Atur timer</span>
          <span>{jumlah} foto</span>
        </div>
        <div className="kartu-isi">
          <Pills label="Timer" options={[3, 5, 10].map((v) => ({ value: v, text: `${v} dtk` }))} isOn={(v) => v === timer} onPick={setTimer} />
          <Pills label="Bunyi" options={[{ value: 'bip', text: 'Bunyi bip' }]} isOn={() => bip} onPick={() => setBip(!bip)} />
        </div>
      </div>
      <div className="bar">
        <button type="button" className="btn utama" disabled={status !== 'siap' || sedang || ganti} onClick={mulai}>Jepret <span aria-hidden="true">↗</span></button>
        <button type="button" className="btn" onClick={ulang}>Ulang</button>
      </div>
    </>
  );
}
