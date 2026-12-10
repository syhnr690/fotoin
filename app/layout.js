import './globals.css';

export const metadata = { title: 'fotoin: photobooth online', description: 'Photo strip langsung dari browser.' };
export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=DM+Sans:wght@400;500;700&family=Space+Mono:wght@400;700&family=Dancing+Script:wght@700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
