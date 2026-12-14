import Link from 'next/link';
import Header from '@/components/Header';
import { MaskotKamera, MaskotLdr, MaskotMata } from '@/components/ToonMascot';

export default function Mode() {
  return (
    <>
      <Header />
      <main>
        <div className="hasil-kepala">
          <MaskotMata />
          <h1>Mau foto gimana?</h1>
        </div>
        <div className="kisi">
          <div className="kartu lemon kartu-bento">
            <div className="kartu-kepala mint">
              <span>Mode 01</span>
              <span>1 Kamera</span>
            </div>
            <div className="kartu-isi">
              <div className="mode-ilustrasi">
                <MaskotKamera className="toon-gerak" />
              </div>
              <h2>Langsung</h2>
              <p>Sendiri atau bareng teman di depan satu kamera. Foto di spot mana aja.</p>
              <Link className="btn penuh" href="/foto">
                <span>Pilih Langsung</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="kartu peri kartu-bento">
            <div className="kartu-kepala">
              <span>Mode 02</span>
              <span>2 Lokasi</span>
            </div>
            <div className="kartu-isi">
              <div className="mode-ilustrasi">
                <MaskotLdr />
              </div>
              <h2>LDR</h2>
              <p>Lagi jauh? Kamu foto di kiri, kirim link, dia foto di kanan.</p>
              <Link className="btn mint penuh" href="/ldr">
                <span>Pilih LDR</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
