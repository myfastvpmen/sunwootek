import Image from 'next/image';
import { asset } from '@/lib/asset';
import styles from './about.module.css';

export const metadata = { title: 'About' };

export default function About() {
  return (
    <main>
      <section className={styles.hero}>
        <Image
          src={asset('/images/airplane-above-clouds.jpg')}
          alt="Airplane Above the Clouds"
          fill
          priority
          sizes="(max-width: 1120px) 100vw, 1120px"
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.overlay} />
        <div className={styles.content}>
          <h1 className="h-display">About Our Business</h1>
          <p className={`subtitle ${styles.subtitle}`}>Creative Solutions</p>
          <div className={styles.text}>
            <p>
              At SUNWOO TEK, we understand that change is not always easy.
              Since 2000, we’ve been helping companies of all sizes respond to
              industry transitions in order to stay competitive. Our years of
              experience have taught us to always make your business success
              our priority.
            </p>
            <p>
              Our team of experts is ready to help you develop strategies for
              not only surviving, but thriving in the future. Give us a call
              today to set up your first consultation.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
