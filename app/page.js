import Link from 'next/link';
import Header from '@/components/Header';
import { FRAMES } from '@/lib/frames';
import { HARGA, KEBIJAKAN_FOTO, PEMBAYARAN_AKTIF } from '@/lib/config';

export default function Beranda() {
  const faq = [
    ['Perlu install aplikasi?', 'Nggak. Cukup buka di browser dan izinkan akses kamera.'],
    ['Fotoku disimpan di mana?', <ul key="kebijakan" className="kebijakan">{KEBIJAKAN_FOTO.map((k) => <li key={k.judul}><strong>{k.judul}.</strong> {k.isi}</li>)}</ul>],
    ['Bayar nggak?', PEMBAYARAN_AKTIF ? `Frame polos gratis. Frame premium ${HARGA} per frame.` : 'Nggak. Semua frame gratis.'],
  ];
  return (
    <>
      <Header />
      <main className="hero">
        <h1>Photobooth-nya <span className="stabilo">di HP kamu</span></h1>
        <p>Jepret photo strip bareng teman atau pasangan yang jauh, hias sesukamu, simpan.</p>
        <div className="baris">
          <Link className="btn utama" href="/mode">Mulai foto</Link>
          <Link className="btn" href="/ldr">Foto LDR</Link>
        </div>
        <h2>Pilih frame-mu</h2>
        <div className="kisi">
          {FRAMES.map((f) => (
            <div key={f.id} className="kartu"><strong>{f.nama}</strong><span>{PEMBAYARAN_AKTIF && f.premium ? `Premium, ${HARGA}` : 'Gratis'}</span></div>
          ))}
        </div>
        <h2>Sering ditanya</h2>
        {faq.map(([q, a]) => (
          <details key={q}><summary>{q}</summary>{typeof a === 'string' ? <p>{a}</p> : a}</details>
        ))}
      </main>
    </>
  );
}
