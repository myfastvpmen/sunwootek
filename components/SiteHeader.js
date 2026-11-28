'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, SITE_NAME } from '@/lib/site';
import { asset } from '@/lib/asset';
import styles from './SiteHeader.module.css';

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <Image
          src={asset('/images/sunwoo-tek-logo.png')}
          alt="SUNWOO TEK logo"
          width={110}
          height={112}
          priority
        />
        <span className={styles.name}>{SITE_NAME}</span>
      </Link>
      <nav aria-label="Main">
        <ul className={styles.nav}>
          {NAV_ITEMS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={styles.link}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
