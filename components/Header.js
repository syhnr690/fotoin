import Link from 'next/link';

export default function Header({ langkah }) {
  return (
    <header className="header">
      <Link href="/" className="logo">fotoin<span>.</span></Link>
      {langkah && (
        <ol className="langkah">
          {['Jepret', 'Hias', 'Simpan'].map((t, i) => (
            <li key={t} className={i + 1 === langkah ? 'aktif' : ''} aria-current={i + 1 === langkah ? 'step' : undefined}>
              {i + 1}<span> {t}</span>
            </li>
          ))}
        </ol>
      )}
      <Link href="/" className="keluar">Keluar</Link>
    </header>
  );
}
