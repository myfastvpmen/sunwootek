import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.sunwootek.com'),
  openGraph: { siteName: 'SUNWOO TEK', type: 'website' },
};

export const viewport = {
  themeColor: '#142434',
};

// Korean is the default language; the English page sets lang="en" on its
// own wrapper element.
export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
