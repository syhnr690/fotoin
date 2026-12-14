import Link from 'next/link';
import { MaskotMata } from './ToonMascot';

export default function BelumAdaFoto() {
  return (
    <div className="kartu lembut-lemon kartu-bento">
      <div className="kartu-kepala koral">
        <span>Belum ada foto</span>
        <span>Ops!</span>
      </div>
      <div className="kartu-isi">
        <div className="hasil-kepala">
          <MaskotMata />
        </div>
        <h2>Belum ada foto</h2>
        <p>Jepret dulu, nanti stripnya muncul di sini.</p>
        <Link className="btn utama penuh" href="/foto">
          <span>Mulai foto</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
