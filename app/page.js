import Link from 'next/link';
import Header from '@/components/Header';
import { FRAMES } from '@/lib/frames';
import { HARGA, KEBIJAKAN_FOTO, PEMBAYARAN_AKTIF, TAGLINE } from '@/lib/config';

const POIN = [
  ['Tanpa antre', 'Nggak perlu nunggu giliran di depan box. Cukup buka di HP kamu.', 'lemon'],
  ['Foto di mana aja', 'Pojok kafe, dekat jendela, atau tangga. Interior sekitar jadi latar fotomu, nggak terbatas di dalam box.', 'mint'],
  ['Tanpa install', 'Langsung dari browser. Izinkan kamera, lalu jepret.', 'peri'],
  ['Gratis', 'Versi pertama ini gratis, semua frame bisa kamu pakai.', 'koral'],
];

export default function Beranda() {
  const faq = [
    ['Perlu install aplikasi?', 'Nggak. Cukup buka di browser dan izinkan akses kamera.'],
    ['Bisa foto di mana aja?', 'Bisa. Selama HP kamu punya kamera dan internet, kafe, taman, atau rumah bisa jadi spot fotomu.'],
    ['Fotoku disimpan di mana?', <ul key="kebijakan" className="kebijakan">{KEBIJAKAN_FOTO.map((k) => <li key={k.judul}><strong>{k.judul}.</strong> {k.isi}</li>)}</ul>],
    ['Bayar nggak?', PEMBAYARAN_AKTIF ? `Frame polos gratis. Frame premium ${HARGA} per frame.` : 'Nggak. Versi pertama ini gratis, semua frame bisa kamu pakai.'],
  ];
  return (
    <>
      <Header />
      <main className="hero">
        <h1>Photobooth <span className="stabilo">tanpa antre.</span></h1>
        <p>{TAGLINE} Cukup pakai HP kamu: jepret photo strip, edit sesukamu, simpan.</p>
        <div className="baris">
          <Link className="btn utama" href="/mode">Mulai foto</Link>
        </div>
        <div className="kisi">
          {POIN.map(([judul, isi, warna]) => (
            <div key={judul} className={`kartu ${warna}`}><strong>{judul}</strong><span>{isi}</span></div>
          ))}
        </div>
        <h2>Pilih frame-mu</h2>
        <div className="kisi">
          {FRAMES.map((f) => (
            <div key={f.id} className={`kartu frame-${f.id}`}><strong>{f.nama}</strong><span>{PEMBAYARAN_AKTIF && f.premium ? `Premium, ${HARGA}` : 'Gratis'}</span></div>
          ))}
        </div>
        <div className="kartu ldr">
          <strong>Lagi jauh dari dia?</strong>
          <span>Ada juga mode LDR: kamu foto di kiri, kirim link, dia foto di kanan.</span>
          <Link className="btn" href="/ldr">Coba Foto LDR</Link>
        </div>
        <h2>Sering ditanya</h2>
        {faq.map(([q, a]) => (
          <details key={q}><summary>{q}</summary>{typeof a === 'string' ? <p>{a}</p> : a}</details>
        ))}
        <footer className="kaki">
          <span className="logo">fotoin<span>.</span></span>
          <span>{TAGLINE}</span>
        </footer>
      </main>
    </>
  );
}
