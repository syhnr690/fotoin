import Link from 'next/link';
import Header from '@/components/Header';
import { MaskotKamera, MaskotLdr, MaskotMata, MaskotStrip } from '@/components/ToonMascot';
import { FRAMES } from '@/lib/frames';
import { HARGA, KEBIJAKAN_FOTO, PEMBAYARAN_AKTIF, TAGLINE } from '@/lib/config';

const POIN = [
  ['01. Tanpa antre', 'Nggak perlu nunggu giliran di depan box. Cukup buka di HP kamu.', 'Instan'],
  ['02. Foto di mana aja', 'Pojok kafe, dekat jendela, atau tangga. Interior sekitar jadi latar fotomu.', 'Fleksibel'],
  ['03. Tanpa install', 'Langsung dari browser. Izinkan kamera, lalu jepret.', 'Ringan'],
  ['04. Gratis', 'Versi pertama ini gratis, semua frame bisa kamu pakai.', 'Rp0'],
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
        <section className="panggung-hero" aria-label="Perkenalan fotoin">
          <div className="panggung-teks">
            <h1>Photobooth <span className="stabilo">tanpa antre.</span></h1>
            <p>{TAGLINE} Cukup pakai HP kamu: jepret photo strip, edit sesukamu, simpan.</p>
            <Link className="btn utama" href="/mode">Mulai foto <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="panggung-visual">
            <MaskotKamera className="toon-gerak" />
          </div>
        </section>

        <section className="bento-kartu" aria-label="Keunggulan fotoin">
          <div className="bento-kepala">
            <span>Kenapa fotoin.?</span>
            <span>01 – 04</span>
          </div>
          <div className="bento-isi">
            <div className="bento-daftar">
              {POIN.map(([judul, isi, label]) => (
                <div key={judul} className="bento-baris">
                  <div className="bento-baris-atas">
                    <span>{judul}</span>
                    <span>{label}</span>
                  </div>
                  <p>{isi}</p>
                </div>
              ))}
            </div>
            <div className="bento-maskot">
              <MaskotStrip className="toon-gerak" />
            </div>
          </div>
          <div className="bento-kaki">
            <Link className="btn lemon penuh" href="/mode">
              <span>Jepret photo strip sekarang</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <h2>Pilih frame-mu</h2>
        <div className="kisi">
          {FRAMES.map((f, i) => (
            <div key={f.id} className={`kartu frame-${f.id} frame-kartu`}>
              <div className="frame-atas">
                <span>0{i + 1}</span>
                <span>{PEMBAYARAN_AKTIF && f.premium ? `Premium, ${HARGA}` : 'Gratis'}</span>
              </div>
              <div className="frame-badan">
                <svg width="42" height="54" viewBox="0 0 42 54" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="38" height="50" rx="6" fill="#FFFFFF" stroke="#17131F" strokeWidth="2.5" />
                  <rect x="7" y="7" width="28" height="12" rx="3" fill="#FFD84D" stroke="#17131F" strokeWidth="2" />
                  <rect x="7" y="22" width="28" height="12" rx="3" fill="#B9B4FF" stroke="#17131F" strokeWidth="2" />
                  <rect x="7" y="37" width="28" height="9" rx="3" fill="#FF6B57" stroke="#17131F" strokeWidth="2" />
                </svg>
                <strong>{f.nama}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="kartu ldr kartu-bento">
          <div className="kartu-kepala">
            <span>Mode LDR</span>
            <span>2 Lokasi</span>
          </div>
          <div className="kartu-isi">
            <div className="hasil-kepala"><MaskotLdr /></div>
            <strong>Lagi jauh dari dia?</strong>
            <span>Ada juga mode LDR: kamu foto di kiri, kirim link, dia foto di kanan.</span>
            <Link className="btn lemon penuh" href="/ldr">
              <span>Coba Foto LDR</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <h2>Sering ditanya</h2>
        {faq.map(([q, a]) => (
          <details key={q}><summary>{q}</summary>{typeof a === 'string' ? <p>{a}</p> : a}</details>
        ))}

        <footer className="kaki">
          <MaskotMata />
          <span className="logo">fotoin<span>.</span></span>
          <span>{TAGLINE}</span>
        </footer>
      </main>
    </>
  );
}
