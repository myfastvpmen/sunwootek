import Image from 'next/image';
import { asset } from '@/lib/asset';
import styles from './SplitSection.module.css';

/**
 * Gray text panel on the left, full-bleed photo on the right
 * (stacked on small screens).
 */
export default function SplitSection({
  image,
  imageAlt,
  align = 'left',
  priority = false,
  children,
}) {
  return (
    <section className={styles.section}>
      <div
        className={`${styles.panel} ${align === 'center' ? styles.center : ''}`}
      >
        <div className={styles.content}>{children}</div>
      </div>
      <div className={styles.media}>
        <Image
          src={asset(image)}
          alt={imageAlt}
          fill
          sizes="(max-width: 900px) 100vw, 560px"
          priority={priority}
          style={{ objectFit: 'cover' }}
        />
      </div>
    </section>
  );
}
