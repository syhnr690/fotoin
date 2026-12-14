'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Camera from '@/components/Camera';
import Pills from '@/components/Pills';
import Strip from '@/components/Strip';
import { MaskotLdr, MaskotMata } from '@/components/ToonMascot';
import { FRAMES } from '@/lib/frames';
import { PEMBAYARAN_AKTIF } from '@/lib/config';

const JUMLAH = 3;
const kosong = Array.from({ length: JUMLAH }, () => null);
const pilihan = FRAMES.filter((f) => !PEMBAYARAN_AKTIF || !f.premium);

// Langkah 1: pilih frame. Langkah 2: foto, dengan preview kamera di slot kolase.
// Foto sisi kiri disimpan terpisah supaya tidak menimpa strip Mode Langsung.
export default function LdrKiri() {
  const router = useRouter();
  const [frame, setFrame] = useState('klasik');
  const [kamera, setKamera] = useState(false);

  return (
    <>
      <Header langkah={1} />
      <main>
        {!kamera ? (
          <>
            <div className="hasil-kepala">
              <MaskotLdr />
              <h1>Pilih frame dulu</h1>
            </div>
            <Strip data={{ photos: kosong, partner: kosong, frame, filter: 'Normal', stickers: [], caption: 'jauh tapi bareng' }} />
            <div className="kartu lembut-peri kartu-bento">
              <div className="kartu-kepala">
                <span>Atur frame LDR</span>
                <span>Sisi kiri</span>
              </div>
              <div className="kartu-isi">
                <Pills label="Frame" options={pilihan.map((f) => ({ value: f.id, text: f.nama }))} isOn={(v) => v === frame} onPick={setFrame} />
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
              <h1>Giliran kamu, sisi kiri</h1>
            </div>
            <Camera jumlah={JUMLAH} kolase={{ frame, sisi: 'kiri', lain: null }} onSelesai={(photos) => {
              try {
                sessionStorage.setItem('fotoin-ldr', JSON.stringify(photos));
                sessionStorage.setItem('fotoin-ldr-frame', frame);
              } catch {}
              router.push('/ldr/kirim');
            }} />
          </>
        )}
      </main>
    </>
  );
}
