import Link from 'next/link';

export default function BelumAdaFoto() {
  return (
    <div className="kartu lembut-lemon">
      <h2>Belum ada foto</h2>
      <p>Jepret dulu, nanti stripnya muncul di sini.</p>
      <Link className="btn utama" href="/foto">Mulai foto</Link>
    </div>
  );
}
