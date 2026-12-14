'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import { MaskotLdr, MaskotMata } from '@/components/ToonMascot';
import { MASA_LINK, SITE_URL } from '@/lib/config';
import { kirimKiri } from '@/lib/ldrClient';

export default function LdrKirim() {
  const [photos, setPhotos] = useState(null);
  const [frame, setFrame] = useState('klasik');
  const [kode, setKode] = useState(null);
  const [galat, setGalat] = useState('');
  const [salin, setSalin] = useState(false);
  const jalan = useRef(false);

  function kirimLagi(p, fr = frame) {
    setGalat('');
    kirimKiri(p, fr).then((d) => setKode(d.kode)).catch((e) => setGalat(e.message));
  }

  useEffect(() => {
    if (jalan.current) return;
    jalan.current = true;
    let p = [];
    try { p = JSON.parse(sessionStorage.getItem('fotoin-ldr') || '[]'); } catch {}
    let fr = 'klasik';
    try { fr = sessionStorage.getItem('fotoin-ldr-frame') || 'klasik'; } catch {}
    setPhotos(p);
    setFrame(fr);
    if (p.length === 3) kirimLagi(p, fr);
  }, []);

  const link = kode && typeof window !== 'undefined' ? `${SITE_URL || window.location.origin}/ldr/${kode}` : '';
  const bisaBagikan = link && typeof navigator.share === 'function';

  async function salinLink() {
    try { await navigator.clipboard.writeText(link); setSalin(true); setTimeout(() => setSalin(false), 2000); } catch {}
  }

  return (
    <>
      <Header langkah={1} />
      <main>
        <div className="hasil-kepala">
          <MaskotLdr />
          <h1>Sisi kamu beres</h1>
        </div>
        {photos?.length === 3 && (
          <Strip data={{ photos, partner: [null, null, null], frame, filter: 'Normal', stickers: [], caption: 'jauh tapi bareng' }} />
        )}
        {photos && photos.length !== 3 && (
          <div className="kartu lembut-lemon kartu-bento">
            <div className="kartu-kepala">
              <span>Mode LDR</span>
              <span>Kosong</span>
            </div>
            <div className="kartu-isi">
              <div className="hasil-kepala"><MaskotMata /></div>
              <p role="status">Belum ada foto sisi kamu.</p>
              <Link className="btn utama penuh" href="/ldr"><span>Mulai foto</span><span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        )}
        {photos?.length === 3 && (
          <div className={`kartu kartu-bento ${kode ? 'lembut-mint' : galat ? 'lembut-koral' : 'lembut-lemon'}`}>
            <div className={`kartu-kepala ${kode ? 'mint' : galat ? 'koral' : ''}`}>
              <span>Kirim ke pasangan</span>
              <span>{MASA_LINK}</span>
            </div>
            <div className="kartu-isi">
              {!kode && !galat && <p role="status"><strong>Menyimpan dan membuat link...</strong></p>}
              {galat && (
                <>
                  <p role="alert"><strong>{galat}</strong></p>
                  <button type="button" className="btn utama" onClick={() => kirimLagi(photos)}>Coba lagi</button>
                </>
              )}
              {kode && (
                <>
                  <p>Kirim link ini ke pasanganmu. Link berlaku {MASA_LINK}.</p>
                  <p><strong>{link}</strong></p>
                  <div className="baris">
                    <button type="button" className="btn utama" onClick={salinLink}>{salin ? 'Tersalin!' : 'Salin link'}</button>
                    {bisaBagikan && <button type="button" className="btn" onClick={() => navigator.share({ url: link }).catch(() => {})}>Bagikan</button>}
                    <Link className="btn lemon" href={`/ldr/${kode}/hasil`}>Lihat hasil <span aria-hidden="true">↗</span></Link>
                  </div>
                </>
              )}
              <Link className="btn" href="/ldr">Foto ulang</Link>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
