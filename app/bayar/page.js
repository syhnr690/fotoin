'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { getFrame } from '@/lib/frames';
import { HARGA, PEMBAYARAN_AKTIF } from '@/lib/config';
import { redirect } from 'next/navigation';
import { load, save } from '@/lib/store';

// TAHAP 3: sambungkan ke app/api/bayar. Belum ada pembayaran beneran.
export default function Bayar() {
  if (!PEMBAYARAN_AKTIF) redirect('/hasil');
  const [data, setData] = useState(null);
  useEffect(() => setData(load()), []);

  if (!data) return <Header langkah={3} />;
  if (!data.photos.length) return <><Header langkah={3} /><main><BelumAdaFoto /></main></>;
  const frame = getFrame(data.frame);

  return (
    <>
      <Header langkah={3} />
      <main>
        <h1>Buka frame {frame.nama}</h1>
        <Strip data={{ ...data, watermark: true }} />
        <div className="kartu lembut-lemon">
          <p>{HARGA} untuk frame ini, dipakai di strip yang sekarang. Tanpa daftar akun.</p>
          <div className="qris">[KODE QRIS]</div>
          <p role="status"><strong>Pembayaran belum aktif.</strong></p>
          <Link className="btn" href="/hias" onClick={() => save({ frame: 'klasik' })}>Pakai frame gratis</Link>
        </div>
      </main>
    </>
  );
}
