'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { getFrame } from '@/lib/frames';
import { load } from '@/lib/store';
import { PEMBAYARAN_AKTIF } from '@/lib/config';

export default function Hasil() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    const d = load();
    if (PEMBAYARAN_AKTIF && d.photos.length && getFrame(d.frame).premium) router.replace('/bayar');
    else setData(d);
  }, [router]);

  const siap = (canvas) => canvas.toBlob((blob) => setFile(new File([blob], 'fotoin.png', { type: 'image/png' })), 'image/png');

  function unduh() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  if (!data) return <Header langkah={3} />;
  if (!data.photos.length) return <><Header langkah={3} /><main><BelumAdaFoto /></main></>;
  const bisaBagikan = file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });

  return (
    <>
      <Header langkah={3} />
      <main>
        <h1>Strip kamu jadi!</h1>
        <Strip data={data} onReady={siap} />
        <div className="baris">
          <button type="button" className="btn utama" disabled={!file} onClick={unduh}>Unduh PNG</button>
          <button type="button" className="btn" disabled={!file} onClick={() => window.print()}>Cetak</button>
          {bisaBagikan && <button type="button" className="btn" onClick={() => navigator.share({ files: [file] }).catch(() => {})}>Bagikan</button>}
          <Link className="btn" href="/simpan">Simpan ke folder</Link>
          <Link className="btn" href="/hias">Hias lagi</Link>
          <Link className="btn" href="/mode">Foto lagi</Link>
        </div>
      </main>
    </>
  );
}
