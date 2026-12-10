'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Pills from './Pills';

const tunggu = (ms) => new Promise((ok) => setTimeout(ok, ms));

export default function Camera({ jumlah, onSelesai }) {
  const video = useRef(null);
  const stream = useRef(null);
  const audio = useRef(null);
  const jalan = useRef(0);
  const [status, setStatus] = useState('memuat'); // memuat | siap | gagal
  const [timer, setTimer] = useState(3);
  const [bip, setBip] = useState(true);
  const [hitung, setHitung] = useState(null);
  const [photos, setPhotos] = useState([]);

  const buka = useCallback(async () => {
    setStatus('memuat');
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      if (!video.current) { s.getTracks().forEach((t) => t.stop()); return; }
      stream.current = s;
      video.current.srcObject = s;
      await video.current.play();
      setStatus('siap');
    } catch {
      setStatus('gagal');
    }
  }, []);

  useEffect(() => {
    buka();
    return () => {
      jalan.current++;
      stream.current?.getTracks().forEach((t) => t.stop());
    };
  }, [buka]);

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
    ctx.translate(c.width, 0);
    ctx.scale(-1, 1); // sama seperti yang terlihat di layar (cermin)
    ctx.drawImage(v, (v.videoWidth - sw) / 2, (v.videoHeight - sh) / 2, sw, sh, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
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
      hasil.push(ambil());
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

  return (
    <>
      <div className="kamera">
        <video ref={video} playsInline muted />
        {hitung !== null && <div className="hitung" role="timer" aria-live="assertive">{hitung}</div>}
        {status === 'siap' && <div className="nomor">Foto {Math.min(photos.length + 1, jumlah)} dari {jumlah}</div>}
        {status === 'memuat' && <div className="info">Menyalakan kamera…</div>}
        {status === 'gagal' && (
          <div className="info" role="alert">
            <strong>Kamera belum bisa dipakai</strong>
            <p>Izinkan Kamera di pengaturan situs, lalu coba lagi.</p>
            <button type="button" className="btn" onClick={buka}>Coba lagi</button>
          </div>
        )}
      </div>
      <div className="slot">
        {Array.from({ length: jumlah }, (_, i) =>
          photos[i] ? <img key={i} src={photos[i]} alt={`Foto ${i + 1}`} /> : <div key={i}>{i + 1}</div>
        )}
      </div>
      <Pills label="Timer" options={[3, 5, 10].map((v) => ({ value: v, text: `${v} dtk` }))} isOn={(v) => v === timer} onPick={setTimer} />
      <Pills label="Bunyi" options={[{ value: 'bip', text: 'Bunyi bip' }]} isOn={() => bip} onPick={() => setBip(!bip)} />
      <div className="bar">
        <button type="button" className="btn utama" disabled={status !== 'siap' || sedang} onClick={mulai}>Jepret</button>
        <button type="button" className="btn" onClick={ulang}>Ulang</button>
      </div>
    </>
  );
}
