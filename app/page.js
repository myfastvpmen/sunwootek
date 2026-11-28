import SplitSection from '@/components/SplitSection';
import ContactSection from '@/components/ContactSection';
import { SITE_DESCRIPTION } from '@/lib/site';
import styles from './home.module.css';

const SERVICES = [
  {
    title: 'Aerospace Manufacturing Companies & Suppliers',
    subtitle: 'GLOBAL PERSPECTIVE, REGIONAL INSIGHTS',
    upper: true,
    image: '/images/airport-apron.jpg',
    imageAlt: 'Image by CHUTTERSNAP',
    body: [
      'We works with both established aerospace players and new market entrants in commercial air transport, business and general aviation. Our independence allows us to offer them objective and insightful market intelligence, born from rigorous analysis and on-the-ground market research.',
      'Working as an integrated unit with our clients’ internal teams, we respond to market forces quickly. Count on us to help you streamline corporate decision making, design forecast models and solution frameworks, create actionable strategic plans–and capture new opportunities.',
    ],
  },
  {
    title: 'MRO Providers & After Market Support',
    subtitle: 'Market research and analysis',
    image: '/images/aircraft-in-hangar.jpg',
    imageAlt: 'Aircraft in Hangar',
    body: [
      'Our client-centric engagement model is based on a collaborative approach where senior principals are personally involved on project teams and committed to solving our client’s most complex challenges. We leverages proven project execution methodologies that have been continuously refined over decades of hands-on project management, problem solving, solution development, execution and implementation.',
    ],
  },
  {
    title: 'Strategic Planning Session',
    subtitle: 'Marketing & Sales',
    image: '/images/business-meeting.jpg',
    imageAlt: 'Business Meeting',
    body: [
      'We do this by drawing together insights from your customers, markets, business environments and internal organization. Then we model the economic implications of these insights and compare them with what’s working for other companies. From there, we work with management to embed change in the organization’s practices and processes. The result? Value-creating commercial strategy that is unique to your business — right down to individual products, programs and customer segments.',
    ],
  },
];

export default function Home() {
  return (
    <main>
      <SplitSection
        image="/images/airplane-above-clouds.jpg"
        imageAlt="Airplane Above the Clouds"
        align="center"
        priority
      >
        <h1 className={styles.heroTitle}>SUNWOO TEK</h1>
        <p className={`subtitle ${styles.heroSubtitle}`}>Avation Consulting</p>
        <p className={styles.heroText}>
          {SITE_DESCRIPTION.replace('aircraft product', 'product')}
        </p>
      </SplitSection>

      <div className="section-heading">
        <h2 className="h-display">Our Services</h2>
        <p className="subtitle">Discover Our Expertise</p>
      </div>

      <div className="sections">
        {SERVICES.map((s) => (
          <SplitSection key={s.title} image={s.image} imageAlt={s.imageAlt}>
            <div className="stack">
              <h3 className="h-section">{s.title}</h3>
              <p
                className={s.upper ? styles.kicker : styles.kickerMuted}
              >
                {s.subtitle}
              </p>
              <div className="body-copy">
                {s.body.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </div>
          </SplitSection>
        ))}

        <div className={styles.contactSpacer}>
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
