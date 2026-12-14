'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import Hiasan from '@/components/Hiasan';
import { ambilSesi } from '@/lib/ldrClient';
import { unduhPng } from '@/lib/unduhStrip';

export default function LdrHasil() {
  const { kode } = useParams();
  const [sesi, setSesi] = useState(undefined);
  const [dataUrl, setDataUrl] = useState('');
  const [sudahUnduh, setSudahUnduh] = useState(false);
  const sudahAuto = useRef(false);
  const [pilih, setPilih] = useState({}); // hanya yang diubah user; sisanya default (frame dari sesi)
  const hias = { frame: sesi?.frame || 'klasik', filter: 'Normal', stickers: ['Bintang', 'Hati'], caption: 'jauh tapi bareng', ...pilih };
  const ubah = (patch) => setPilih((h) => {
    const baru = { ...h, ...patch };
    try { sessionStorage.setItem(`fotoin-ldr-hias-${kode}`, JSON.stringify(baru)); } catch {}
    return baru;
  });
  useEffect(() => {
    try { const t = sessionStorage.getItem(`fotoin-ldr-hias-${kode}`); if (t) setPilih(JSON.parse(t)); } catch {}
  }, [kode]);

  // Cek ulang tiap 5 detik sampai pasangan selesai foto.
  useEffect(() => {
    let batal = false, t;
    const cek = async () => {
      try {
        const s = await ambilSesi(kode);
        if (batal) return;
        setSesi(s);
        if (s && !s.kanan) t = setTimeout(cek, 5000);
      } catch { if (!batal) t = setTimeout(cek, 5000); }
    };
    cek();
    return () => { batal = true; clearTimeout(t); };
  }, [kode]);

  const siap = (c) => {
    const url = c.toDataURL('image/png');
    setDataUrl(url);
    if (!sudahAuto.current) {
      sudahAuto.current = true;
      unduhPng(url, 'fotoin-ldr.png');
      setSudahUnduh(true);
    }
  };
  function unduh() {
    unduhPng(dataUrl, 'fotoin-ldr.png');
  }

  if (sesi === undefined) return <><Header /><main><p role="status">Memuat...</p></main></>;
  if (sesi === null) {
    return (
      <><Header /><main><div className="kartu lembut-koral">
        <h2>Link tidak bisa dibuka</h2>
        <p>Link tidak ditemukan atau sudah kedaluwarsa.</p>
        <Link className="btn utama" href="/mode">Mulai foto sendiri</Link>
      </div></main></>
    );
  }
  if (!sesi.kanan) {
    return (
      <><Header /><main><div className="kartu lembut-lemon">
        <h2>Menunggu pasanganmu</h2>
        <p role="status">Halaman ini otomatis berubah begitu pasanganmu selesai foto.</p>
      </div></main></>
    );
  }
  return (
    <>
      <Header langkah={3} />
      <main>
        <h1>Strip berdua jadi!</h1>
        <Strip data={{ photos: sesi.kiri, partner: sesi.kanan, ...hias }} onReady={siap} />
        {sudahUnduh && (
          <p role="status">Strip otomatis diunduh. Kalau ubah edit, klik <strong>Unduh PNG</strong> lagi.</p>
        )}
        <Hiasan data={hias} ubah={ubah} />
        <div className="baris">
          <button type="button" className="btn utama" disabled={!dataUrl} onClick={unduh}>Unduh PNG</button>
          <button type="button" className="btn" disabled={!dataUrl} onClick={() => window.print()}>Cetak</button>
          <Link className="btn" href={`/simpan?ldr=${kode}`}>Simpan ke folder</Link>
          <Link className="btn" href="/mode">Foto lagi</Link>
        </div>
      </main>
    </>
  );
}
