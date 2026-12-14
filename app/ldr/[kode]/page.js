'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Camera from '@/components/Camera';
import { MaskotLdr, MaskotMata } from '@/components/ToonMascot';
import { ambilSesi, kirimKanan } from '@/lib/ldrClient';

export default function LdrKanan() {
  const { kode } = useParams();
  const router = useRouter();
  const [sesi, setSesi] = useState(undefined); // undefined = memuat, null = tidak ada
  const [galat, setGalat] = useState('');
  const [photos, setPhotos] = useState(null);

  useEffect(() => { ambilSesi(kode).then(setSesi).catch((e) => { setGalat(e.message); setSesi(null); }); }, [kode]);

  function kirim(p) {
    setGalat('');
    kirimKanan(kode, p).then(() => router.push(`/ldr/${kode}/hasil`)).catch((e) => setGalat(e.message));
  }

  if (sesi === undefined) return <><Header /><main><div className="hasil-kepala"><MaskotMata /></div><p role="status">Memuat...</p></main></>;
  if (sesi === null) {
    return (
      <><Header /><main><div className="kartu lembut-koral kartu-bento">
        <div className="kartu-kepala koral"><span>Mode LDR</span><span>Link mati</span></div>
        <div className="kartu-isi">
          <div className="hasil-kepala"><MaskotMata /></div>
          <h2>Link tidak bisa dibuka</h2>
          <p>{galat || 'Link tidak ditemukan atau sudah kedaluwarsa.'}</p>
          <Link className="btn utama penuh" href="/mode"><span>Mulai foto sendiri</span><span aria-hidden="true">↗</span></Link>
        </div>
      </div></main></>
    );
  }
  if (sesi.kanan) {
    return (
      <><Header /><main><div className="kartu lembut-mint kartu-bento">
        <div className="kartu-kepala mint"><span>Mode LDR</span><span>Selesai</span></div>
        <div className="kartu-isi">
          <div className="hasil-kepala"><MaskotLdr /></div>
          <h2>Sisi kanan sudah diisi</h2>
          <Link className="btn utama penuh" href={`/ldr/${kode}/hasil`}><span>Lihat strip berdua</span><span aria-hidden="true">↗</span></Link>
        </div>
      </div></main></>
    );
  }
  return (
    <>
      <Header langkah={1} />
      <main>
        <div className="hasil-kepala">
          <MaskotLdr />
          <h1>Giliran kamu, sisi kanan</h1>
        </div>
        <p>Kolom kiri adalah foto pasanganmu. Kamu mengisi kolom kanan.</p>
        {photos ? (
          <div className={`kartu kartu-bento ${galat ? 'lembut-koral' : 'lembut-lemon'}`}>
            <div className={`kartu-kepala ${galat ? 'koral' : ''}`}><span>Mode LDR</span><span>Mengirim</span></div>
            <div className="kartu-isi">
              {!galat && <p role="status"><strong>Mengirim foto...</strong></p>}
              {galat && <><p role="alert"><strong>{galat}</strong></p><button type="button" className="btn utama" onClick={() => kirim(photos)}>Coba lagi</button></>}
            </div>
          </div>
        ) : (
          <Camera jumlah={3} kolase={{ frame: sesi.frame, sisi: 'kanan', lain: sesi.kiri }} onSelesai={(p) => { setPhotos(p); kirim(p); }} />
        )}
      </main>
    </>
  );
}
