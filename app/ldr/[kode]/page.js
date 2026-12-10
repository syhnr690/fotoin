'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Camera from '@/components/Camera';
import Strip from '@/components/Strip';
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

  if (sesi === undefined) return <><Header /><main><p role="status">Memuat...</p></main></>;
  if (sesi === null) {
    return (
      <><Header /><main><div className="kartu">
        <h2>Link tidak bisa dibuka</h2>
        <p>{galat || 'Link tidak ditemukan atau sudah kedaluwarsa.'}</p>
        <Link className="btn utama" href="/mode">Mulai foto sendiri</Link>
      </div></main></>
    );
  }
  if (sesi.kanan) {
    return (
      <><Header /><main><div className="kartu">
        <h2>Sisi kanan sudah diisi</h2>
        <Link className="btn utama" href={`/ldr/${kode}/hasil`}>Lihat strip berdua</Link>
      </div></main></>
    );
  }
  return (
    <>
      <Header langkah={1} />
      <main>
        <h1>Giliran kamu, sisi kanan</h1>
        <div className="kartu">
          <strong>Foto dari pasanganmu</strong>
          <Strip data={{ photos: sesi.kiri, partner: [null, null, null], frame: 'klasik', filter: 'Normal', stickers: [], caption: 'jauh tapi bareng' }} />
          <p>Sisi kananmu akan mengisi bagian kosong ini.</p>
        </div>
        {photos ? (
          <div className="kartu">
            {!galat && <p role="status"><strong>Mengirim foto...</strong></p>}
            {galat && <><p role="alert"><strong>{galat}</strong></p><button type="button" className="btn utama" onClick={() => kirim(photos)}>Coba lagi</button></>}
          </div>
        ) : (
          <Camera jumlah={3} onSelesai={(p) => { setPhotos(p); kirim(p); }} />
        )}
      </main>
    </>
  );
}
