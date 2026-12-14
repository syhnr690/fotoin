'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { load } from '@/lib/store';
import { ambilSesi } from '@/lib/ldrClient';
import { DRIVE_FOLDER_URL } from '@/lib/config';
import { MaskotMata } from '@/components/ToonMascot';

const driveAman = (url) => (typeof url === 'string' && url.startsWith('https://drive.google.com/') ? url : null);

function Isi() {
  const kode = useSearchParams().get('ldr');
  const [data, setData] = useState(null); // null = memuat, false = tidak ada
  const [file, setFile] = useState(null);
  const [nick, setNick] = useState('');
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState({ jenis: '', teks: '', folderUrl: null, fileUrl: null, parentUrl: null });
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
    setStatus({ jenis: '', teks: '', folderUrl: null, fileUrl: null, parentUrl: null });
    try {
      const f = new FormData();
      f.set('file', file, 'fotoin.png');
      f.set('nickname', nick);
      f.set('pin', pin);
      const r = await fetch('/api/simpan', { method: 'POST', body: f });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(`${d.pesan || 'Gagal menyimpan'}${d.detail ? ` [${d.detail}]` : ''}`);
      try { localStorage.setItem('fotoin-nick', nick); } catch {}
      setStatus({
        jenis: 'ok',
        teks: d.mode === 'drive' ? `Tersimpan di Google Drive (folder "${d.nick}").` : `Tersimpan di folder "${d.nick}".`,
        folderUrl: driveAman(d.folderUrl),
        fileUrl: driveAman(d.fileUrl),
        parentUrl: driveAman(d.parentUrl) || DRIVE_FOLDER_URL,
      });
    } catch (err) {
      setStatus({ jenis: 'galat', teks: err.message, folderUrl: null, fileUrl: null, parentUrl: null });
    } finally {
      setSedang(false);
    }
  }

  if (data === null) return <><Header /><main><p role="status">Memuat...</p></main></>;
  if (data === false) return <><Header /><main><BelumAdaFoto /></main></>;

  const linkFolder = status.folderUrl || status.parentUrl;

  return (
    <>
      <Header langkah={3} />
      <main>
        <div className="hasil-kepala">
          <MaskotMata />
          <h1>Simpan ke folder kamu</h1>
        </div>
        <Strip data={data} onReady={siap} />
        <form className={`kartu kartu-bento ${status.jenis === 'ok' ? 'lembut-mint' : status.jenis === 'galat' ? 'lembut-koral' : 'lembut-peri'}`} onSubmit={kirim}>
          <div className={`kartu-kepala ${status.jenis === 'ok' ? 'mint' : status.jenis === 'galat' ? 'koral' : ''}`}>
            <span>Folder Google Drive</span>
            <span>Nickname + PIN</span>
          </div>
          <div className="kartu-isi">
            <label><strong>Nickname</strong>
              <input type="text" required minLength={3} maxLength={20} autoComplete="nickname" value={nick} onChange={(e) => setNick(e.target.value)} />
            </label>
            <label><strong>PIN (4-6 angka)</strong>
              <input type="password" required inputMode="numeric" pattern="\d{4,6}" maxLength={6} autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
            </label>
            <p>Nickname baru otomatis dibuatkan folder di Google Drive. Nickname yang sudah ada butuh PIN yang sama. Ingat PIN-mu, belum ada cara reset.</p>
            {status.teks && <p role={status.jenis === 'galat' ? 'alert' : 'status'}><strong>{status.teks}</strong></p>}
            {status.jenis === 'ok' && (linkFolder || status.fileUrl) && (
              <div className="baris">
                {linkFolder && (
                  <a className="btn utama" href={linkFolder} target="_blank" rel="noopener noreferrer">
                    Buka folder Google Drive <span aria-hidden="true">↗</span>
                  </a>
                )}
                {status.fileUrl && (
                  <a className="btn" href={status.fileUrl} target="_blank" rel="noopener noreferrer">
                    Lihat foto di Drive <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
            <div className="baris">
              <button type="submit" className="btn utama" disabled={!file || sedang}>{sedang ? 'Menyimpan...' : 'Simpan'} <span aria-hidden="true">↗</span></button>
              <a className="btn" href={DRIVE_FOLDER_URL} target="_blank" rel="noopener noreferrer">Folder Google Drive <span aria-hidden="true">↗</span></a>
              <Link className="btn" href={balik}>Kembali</Link>
            </div>
          </div>
        </form>
      </main>
    </>
  );
}

export default function Simpan() {
  return <Suspense fallback={null}><Isi /></Suspense>;
}
