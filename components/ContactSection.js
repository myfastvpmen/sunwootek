import { CONTACT } from '@/lib/site';
import SplitSection from './SplitSection';
import styles from './ContactSection.module.css';

export default function ContactSection({ priority = false }) {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    CONTACT.mapQuery
  )}&z=14&output=embed`;

  return (
    <div className={styles.wrap}>
      <SplitSection
        image="/images/takeoff.jpg"
        imageAlt="Takeoff"
        align="center"
        priority={priority}
      >
        <h2 className="h-display">Contact Us</h2>
        <div className={styles.details}>
          {CONTACT.offices.map((office) => (
            <p key={office}>{office}</p>
          ))}
          <p className={styles.gap}>
            {CONTACT.emails.map((email, i) => (
              <span key={email}>
                {i > 0 && ' / '}
                <a href={`mailto:${email}`}>{email}</a>
              </span>
            ))}
          </p>
          <p className={styles.gap}>
            <a href={`tel:${CONTACT.phone.replace(/-/g, '')}`}>
              {CONTACT.phone}
            </a>
          </p>
        </div>
      </SplitSection>
      <iframe
        className={styles.map}
        title={`Map: ${CONTACT.mapQuery}`}
        src={mapSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
