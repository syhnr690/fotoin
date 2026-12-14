'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Hiasan from '@/components/Hiasan';
import Strip from '@/components/Strip';
import BelumAdaFoto from '@/components/BelumAdaFoto';
import { MaskotMata } from '@/components/ToonMascot';
import { getFrame } from '@/lib/frames';
import { PEMBAYARAN_AKTIF } from '@/lib/config';
import { load, save } from '@/lib/store';

export default function Hias() {
  const [data, setData] = useState(null);
  useEffect(() => setData(load()), []);
  const ubah = (patch) => setData(save(patch));

  if (!data) return <Header langkah={2} />;
  if (!data.photos.length) return <><Header langkah={2} /><main><BelumAdaFoto /></main></>;

  const premium = PEMBAYARAN_AKTIF && getFrame(data.frame).premium;

  return (
    <>
      <Header langkah={2} />
      <main className="hias">
        <div className="hasil-kepala">
          <MaskotMata />
          <h1>Edit strip kamu</h1>
        </div>
        <Strip data={{ ...data, watermark: premium }} />
        <Hiasan data={data} ubah={ubah} />
        <div className="bar">
          <Link className="btn utama" href={premium ? '/bayar' : '/hasil'}>
            {premium ? 'Bayar dan simpan' : 'Lanjut simpan'} <span aria-hidden="true">↗</span>
          </Link>
          <Link className="btn" href="/foto">Foto ulang</Link>
        </div>
      </main>
    </>
  );
}
