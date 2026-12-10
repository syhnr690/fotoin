import Link from 'next/link';
import Header from '@/components/Header';

export default function Mode() {
  return (
    <>
      <Header />
      <main>
        <h1>Mau foto gimana?</h1>
        <div className="kisi">
          <div className="kartu" style={{ background: 'var(--lemon)' }}>
            <h2>Langsung</h2><p>Sendiri atau berdua di depan satu kamera.</p>
            <Link className="btn" href="/foto">Pilih Langsung</Link>
          </div>
          <div className="kartu" style={{ background: 'var(--peri)' }}>
            <h2>LDR</h2><p>Kamu foto di kiri, kirim link, dia foto di kanan.</p>
            <Link className="btn" href="/ldr">Pilih LDR</Link>
          </div>
        </div>
      </main>
    </>
  );
}
