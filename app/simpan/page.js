'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { load } from '@/lib/store';
import { ambilSesi } from '@/lib/ldrClient';

function Isi() {
  const kode = useSearchParams().get('ldr');
  const [data, setData] = useState(null); // null = memuat, false = tidak ada
  const [file, setFile] = useState(null);
  const [nick, setNick] = useState('');
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState({ jenis: '', teks: '' });
  const [sedang, setSedang] = useState(false);

  useEffect(() => {
    if (kode) {
      let hias = {};
      try { hias = JSON.parse(sessionStorage.getItem(`fotoin-ldr-hias-${kode}`) || '{}'); } catch {}
      ambilSesi(kode).then((s) => setData(s?.kanan ? { frame: s.frame || 'klasik', filter: 'Normal', stickers: ['Bintang', 'Hati'], caption: 'jauh tapi bareng', ...hias, photos: s.kiri, partner: s.kanan } : false)).catch(() => setData(false));
    } else {
      const d = load();
      setData(d.photos.length ? d : false);
    }
    try { setNick(localStorage.getItem('fotoin-nick') || ''); } catch {}
  }, [kode]);

  const siap = (c) => c.toBlob((b) => setFile(b), 'image/png');
  const balik = kode ? `/ldr/${kode}/hasil` : '/hasil';

  async function kirim(e) {
    e.preventDefault();
    setSedang(true);
    setStatus({ jenis: '', teks: '' });
    try {
      const f = new FormData();
      f.set('file', file, 'fotoin.png');
      f.set('nickname', nick);
      f.set('pin', pin);
      const r = await fetch('/api/simpan', { method: 'POST', body: f });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(`${d.pesan || 'Gagal menyimpan'}${d.detail ? ` [${d.detail}]` : ''}`);
      try { localStorage.setItem('fotoin-nick', nick); } catch {}
      setStatus({ jenis: 'ok', teks: `Tersimpan di folder "${d.nick}".` });
    } catch (err) {
      setStatus({ jenis: 'galat', teks: err.message });
    } finally {
      setSedang(false);
    }
  }

  if (data === null) return <><Header /><main><p role="status">Memuat...</p></main></>;
  if (data === false) return <><Header /><main><BelumAdaFoto /></main></>;
  return (
    <>
      <Header langkah={3} />
      <main>
        <h1>Simpan ke folder kamu</h1>
        <Strip data={data} onReady={siap} />
        <form className={`kartu ${status.jenis === 'ok' ? 'lembut-mint' : status.jenis === 'galat' ? 'lembut-koral' : 'lembut-peri'}`} onSubmit={kirim}>
          <label><strong>Nickname</strong>
            <input type="text" required minLength={3} maxLength={20} autoComplete="nickname" value={nick} onChange={(e) => setNick(e.target.value)} />
          </label>
          <label><strong>PIN (4-6 angka)</strong>
            <input type="password" required inputMode="numeric" pattern="\d{4,6}" maxLength={6} autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
          </label>
          <p>Nickname baru otomatis dibuatkan folder. Nickname yang sudah ada butuh PIN yang sama. Ingat PIN-mu, belum ada cara reset.</p>
          {status.teks && <p role={status.jenis === 'galat' ? 'alert' : 'status'}><strong>{status.teks}</strong></p>}
          <div className="baris">
            <button type="submit" className="btn utama" disabled={!file || sedang}>{sedang ? 'Menyimpan...' : 'Simpan'}</button>
            <Link className="btn" href={balik}>Kembali</Link>
          </div>
        </form>
      </main>
    </>
  );
}

export default function Simpan() {
  return <Suspense fallback={null}><Isi /></Suspense>;
}
