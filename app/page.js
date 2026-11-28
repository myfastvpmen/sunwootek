import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <Image
          src="/logo.svg"
          className={styles.logo}
          alt="logo"
          width={400}
          height={400}
          priority
        />
        <p>SUNWOOTEK website</p>
        <p>
          <code>Under Construction ...</code>
        </p>
      </header>
    </main>
  );
}
