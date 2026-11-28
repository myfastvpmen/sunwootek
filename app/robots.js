export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://www.sunwootek.com/sitemap.xml',
    host: 'https://www.sunwootek.com',
  };
}
