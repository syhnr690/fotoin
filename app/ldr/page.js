'use client';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Camera from '@/components/Camera';

// Foto sisi kiri disimpan terpisah supaya tidak menimpa strip Mode Langsung.
export default function LdrKiri() {
  const router = useRouter();
  return (
    <>
      <Header langkah={1} />
      <main>
        <h1>Giliran kamu, sisi kiri</h1>
        <Camera jumlah={3} onSelesai={(photos) => {
          try { sessionStorage.setItem('fotoin-ldr', JSON.stringify(photos)); } catch {}
          router.push('/ldr/kirim');
        }} />
      </main>
    </>
  );
}
