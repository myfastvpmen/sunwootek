export const dynamic = 'force-static';

const SITE = 'https://www.sunwootek.com';
const languages = { en: `${SITE}/`, ko: `${SITE}/ko/` };

export default function sitemap() {
  return [
    { url: `${SITE}/`, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: `${SITE}/ko/`, changeFrequency: 'monthly', priority: 0.9, alternates: { languages } },
  ];
}
