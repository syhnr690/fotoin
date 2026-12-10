'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Camera from '@/components/Camera';
import Pills from '@/components/Pills';
import { save } from '@/lib/store';

export default function Foto() {
  const router = useRouter();
  const [jumlah, setJumlah] = useState(3);
  return (
    <>
      <Header langkah={1} />
      <main>
        <h1>Pose dulu!</h1>
        <Pills label="Jumlah foto" options={[3, 4].map((v) => ({ value: v, text: `${v} foto` }))} isOn={(v) => v === jumlah} onPick={setJumlah} />
        <Camera key={jumlah} jumlah={jumlah} onSelesai={(photos) => { save({ photos }); router.push('/hias'); }} />
      </main>
    </>
  );
}
