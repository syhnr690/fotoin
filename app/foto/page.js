'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Camera from '@/components/Camera';
import Pills from '@/components/Pills';
import Strip from '@/components/Strip';
import { MaskotMata } from '@/components/ToonMascot';
import { FRAMES } from '@/lib/frames';
import { PEMBAYARAN_AKTIF } from '@/lib/config';
import { save } from '@/lib/store';

const pilihan = FRAMES.filter((f) => !PEMBAYARAN_AKTIF || !f.premium);

// Langkah 1: pilih frame dan jumlah foto. Langkah 2: foto, dengan preview kamera di slot kolase.
export default function Foto() {
  const router = useRouter();
  const [jumlah, setJumlah] = useState(3);
  const [frame, setFrame] = useState('klasik');
  const [kamera, setKamera] = useState(false);

  return (
    <>
      <Header langkah={1} />
      <main>
        {!kamera ? (
          <>
            <div className="hasil-kepala">
              <MaskotMata />
              <h1>Pilih frame dulu</h1>
            </div>
            <Strip data={{ photos: Array.from({ length: jumlah }, () => null), frame, filter: 'Normal', stickers: [], caption: 'bestie day' }} />
            <div className="kartu lembut-peri kartu-bento">
              <div className="kartu-kepala">
                <span>Atur strip-mu</span>
                <span>{jumlah} foto</span>
              </div>
              <div className="kartu-isi">
                <Pills label="Frame" options={pilihan.map((f) => ({ value: f.id, text: f.nama }))} isOn={(v) => v === frame} onPick={setFrame} />
                <Pills label="Jumlah foto" options={[3, 4].map((v) => ({ value: v, text: `${v} foto` }))} isOn={(v) => v === jumlah} onPick={setJumlah} />
                <p>Frame bisa diganti lagi setelah fotonya jadi.</p>
                <button type="button" className="btn utama penuh" onClick={() => setKamera(true)}>
                  <span>Lanjut ke kamera</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="hasil-kepala">
              <MaskotMata />
              <h1>Pose dulu!</h1>
            </div>
            <Camera jumlah={jumlah} kolase={{ frame }} onSelesai={(photos) => { save({ photos, frame }); router.push('/hias'); }} />
          </>
        )}
      </main>
    </>
  );
}
