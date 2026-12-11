'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import GoogleSignInButton from '@/components/GoogleSignInButton';
import { load } from '@/lib/store';
import { ambilSesi } from '@/lib/ldrClient';
import { DRIVE_FOLDER_URL } from '@/lib/config';
import { initAuth, googleSignIn, getAccessToken, logoutGoogle } from '@/lib/googleAuth';

const driveAman = (url) => (typeof url === 'string' && url.startsWith('https://drive.google.com/') ? url : null);

function Isi() {
  const kode = useSearchParams().get('ldr');
  const [data, setData] = useState(null); // null = memuat, false = tidak ada
  const [file, setFile] = useState(null);
  const [nick, setNick] = useState('');
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState({ jenis: '', teks: '', folderUrl: null, fileUrl: null, parentUrl: null });
  const [sedang, setSedang] = useState(false);

  const [serverDrive, setServerDrive] = useState(null);
  const [parentUrl, setParentUrl] = useState(DRIVE_FOLDER_URL);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [sedangLogin, setSedangLogin] = useState(false);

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

    fetch('/api/simpan')
      .then((r) => (r.ok ? r.json() : null))
      .then((info) => {
        setServerDrive(!!info?.serverDrive);
        if (driveAman(info?.parentUrl)) setParentUrl(info.parentUrl);
      })
      .catch(() => setServerDrive(false));

    const unsubscribe = initAuth(
      (u, t) => { setUser(u); setToken(t); },
      () => { setUser(null); setToken(null); }
    );
    return () => unsubscribe?.();
  }, [kode]);

  const siap = (c) => c.toBlob((b) => setFile(b), 'image/png');
  const balik = kode ? `/ldr/${kode}/hasil` : '/hasil';
  const butuhLogin = serverDrive === false && !token;

  async function masukGoogle() {
    setSedangLogin(true);
    setStatus({ jenis: '', teks: '', folderUrl: null, fileUrl: null, parentUrl: null });
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setToken(res.accessToken);
      }
    } catch (err) {
      setStatus({ jenis: 'galat', teks: err?.message || 'Gagal login Google.', folderUrl: null, fileUrl: null, parentUrl: null });
    } finally {
      setSedangLogin(false);
    }
  }

  async function keluarGoogle() {
    await logoutGoogle();
    setUser(null);
    setToken(null);
  }

  async function kirim(e) {
    e.preventDefault();
    setSedang(true);
    setStatus({ jenis: '', teks: '', folderUrl: null, fileUrl: null, parentUrl: null });
    try {
      const f = new FormData();
      f.set('file', file, 'fotoin.png');
      f.set('nickname', nick);
      f.set('pin', pin);
      const activeToken = getAccessToken() || token;
      const headers = activeToken ? { Authorization: `Bearer ${activeToken}` } : undefined;
      const r = await fetch('/api/simpan', { method: 'POST', headers, body: f });
      const d = await r.json().catch(() => ({}));
      if (r.status === 401 && activeToken) {
        setUser(null);
        setToken(null);
      }
      if (!r.ok) throw new Error(`${d.pesan || 'Gagal menyimpan'}${d.detail ? ` [${d.detail}]` : ''}`);
      try { localStorage.setItem('fotoin-nick', nick); } catch {}
      setStatus({
        jenis: 'ok',
        teks: d.mode === 'drive' ? `Tersimpan di Google Drive (folder "${d.nick}").` : `Tersimpan di folder "${d.nick}".`,
        folderUrl: driveAman(d.folderUrl),
        fileUrl: driveAman(d.fileUrl),
        parentUrl: driveAman(d.parentUrl) || parentUrl,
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
        <h1>Simpan ke folder kamu</h1>
        <Strip data={data} onReady={siap} />
        <form className={`kartu ${status.jenis === 'ok' ? 'lembut-mint' : status.jenis === 'galat' ? 'lembut-koral' : 'lembut-peri'}`} onSubmit={kirim}>
          {serverDrive === false && !token && (
            <>
              <p><strong>Hubungkan Google Drive dulu</strong> supaya foto langsung tersimpan ke folder tujuan.</p>
              <GoogleSignInButton onClick={masukGoogle} disabled={sedangLogin} label={sedangLogin ? 'Menghubungkan...' : 'Sign in with Google'} />
            </>
          )}
          {user && token && (
            <div className="akun-drive">
              <span>Google Drive terhubung: <strong>{user.email || user.displayName}</strong></span>
              <button type="button" className="link-teks" onClick={keluarGoogle}>Ganti akun</button>
            </div>
          )}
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
                  Buka folder Google Drive
                </a>
              )}
              {status.fileUrl && (
                <a className="btn" href={status.fileUrl} target="_blank" rel="noopener noreferrer">
                  Lihat foto di Drive
                </a>
              )}
            </div>
          )}
          <div className="baris">
            <button type="submit" className="btn utama" disabled={!file || sedang || serverDrive === null || butuhLogin}>
              {sedang ? 'Menyimpan...' : 'Simpan'}
            </button>
            <a className="btn" href={parentUrl} target="_blank" rel="noopener noreferrer">Folder induk Drive</a>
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
