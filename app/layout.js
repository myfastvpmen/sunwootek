import '@fontsource-variable/work-sans';
import '@fontsource-variable/figtree';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const metadata = {
  metadataBase: new URL('https://www.sunwootek.com'),
  title: {
    default: `Home | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    url: '/',
  },
};

export const viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
