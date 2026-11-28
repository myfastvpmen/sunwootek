import { SITE_NAME } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer
      style={{ padding: '96px 16px 48px', textAlign: 'center', fontSize: 14 }}
    >
      ©{new Date().getFullYear()} {SITE_NAME}
    </footer>
  );
}
