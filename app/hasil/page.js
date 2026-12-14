'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { getFrame } from '@/lib/frames';
import { load } from '@/lib/store';
import { PEMBAYARAN_AKTIF } from '@/lib/config';
import { unduhPng } from '@/lib/unduhStrip';
import { MaskotMata } from '@/components/ToonMascot';

export default function Hasil() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [file, setFile] = useState(null);
  const [dataUrl, setDataUrl] = useState('');
  const [sudahUnduh, setSudahUnduh] = useState(false);
  const sudahAuto = useRef(false);

  useEffect(() => {
    const d = load();
    if (PEMBAYARAN_AKTIF && d.photos.length && getFrame(d.frame).premium) router.replace('/bayar');
    else setData(d);
  }, [router]);

  const siap = (canvas) => {
    const url = canvas.toDataURL('image/png');
    setDataUrl(url);
    canvas.toBlob((blob) => {
      if (blob) setFile(new File([blob], 'fotoin.png', { type: 'image/png' }));
    }, 'image/png');
    if (!sudahAuto.current) {
      sudahAuto.current = true;
      unduhPng(url, 'fotoin.png');
      setSudahUnduh(true);
    }
  };

  function unduh() {
    unduhPng(dataUrl, 'fotoin.png');
  }

  if (!data) return <Header langkah={3} />;
  if (!data.photos.length) return <><Header langkah={3} /><main><BelumAdaFoto /></main></>;
  const bisaBagikan = file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });

  return (
    <>
      <Header langkah={3} />
      <main>
        <div className="hasil-kepala">
          <MaskotMata />
          <h1>Strip kamu jadi!</h1>
        </div>
        <Strip data={data} onReady={siap} />
        <div className="kartu lembut-peri kartu-bento">
          <div className="kartu-kepala mint">
            <span>Strip siap!</span>
            <span>PNG</span>
          </div>
          <div className="kartu-isi">
            {sudahUnduh && (
              <p role="status">Strip otomatis diunduh. Kalau belum masuk, klik <strong>Unduh PNG</strong>.</p>
            )}
            <div className="baris">
              <button type="button" className="btn utama" disabled={!dataUrl} onClick={unduh}>Unduh PNG <span aria-hidden="true">↗</span></button>
              <button type="button" className="btn" disabled={!dataUrl} onClick={() => window.print()}>Cetak</button>
              {bisaBagikan && <button type="button" className="btn" onClick={() => navigator.share({ files: [file] }).catch(() => {})}>Bagikan</button>}
              <Link className="btn lemon" href="/simpan">Simpan ke folder <span aria-hidden="true">↗</span></Link>
              <Link className="btn" href="/hias">Edit lagi</Link>
              <Link className="btn" href="/mode">Foto lagi</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
