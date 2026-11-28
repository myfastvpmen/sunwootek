import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.sunwootek.com'),
  openGraph: { siteName: 'SUNWOO TEK', type: 'website' },
};

export const viewport = {
  themeColor: '#142434',
};

// English is the default language; the Korean page sets lang="ko" on its
// own wrapper element.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
