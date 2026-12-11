import { Bricolage_Grotesque, DM_Sans, Space_Mono, Dancing_Script } from 'next/font/google';
import './globals.css';
import { TAGLINE } from '@/lib/config';

// Font brand: Bricolage Grotesque (judul, logo), DM Sans (teks).
// Space Mono dan Dancing Script hanya dipakai di gambar frame (Struk, Nusantara), jadi tidak di-preload.
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-bricolage', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-dm', display: 'swap' });
const spaceMono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-mono', display: 'swap', preload: false });
const dancing = Dancing_Script({ subsets: ['latin'], weight: ['700'], variable: '--font-script', display: 'swap', preload: false });

const alamat = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

const judul = 'fotoin. | photobooth tanpa antre, cukup pakai HP';
const deskripsi = `${TAGLINE} Photobooth tanpa antre: cukup pakai HP, tanpa install aplikasi. Versi pertama gratis.`;

export const metadata = {
  metadataBase: new URL(alamat),
  title: judul,
  description: deskripsi,
  applicationName: 'fotoin.',
  openGraph: { title: judul, description: deskripsi, siteName: 'fotoin.', type: 'website', locale: 'id_ID' },
  twitter: { card: 'summary_large_image', title: judul, description: deskripsi },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#F4F1FF' };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${bricolage.variable} ${dmSans.variable} ${spaceMono.variable} ${dancing.variable}`}>
      <body>{children}</body>
    </html>
  );
}
