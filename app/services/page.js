import SplitSection from '@/components/SplitSection';

export const metadata = { title: 'Services' };

const SERVICES = [
  {
    title: 'Strategic Planning Session',
    image: '/images/business-meeting.jpg',
    imageAlt: 'Business Meeting',
    body: 'We examine what organizations are doing to stay relevant and competitive in this fast-paced world, and which ones are doing it best. We then strategize using smart tools and global resources in order to understand the implications of every choice our clients can make. Get in touch to learn more about how this service can help you.',
  },
  {
    title: 'Branding & Positioning Analysis',
    image: '/images/brainstorming.jpg',
    imageAlt: 'Brainstorming',
    body: 'With years of experience, our staff has the capabilities and expertise to take your business to the next level. At SUNWOO TEK, we combine our insights and skills to transform your processes and strategies, and in turn, your company. We’re proud to help shape and improve how our clients structure and manage their business.',
  },
  {
    title: 'Introductory Consultation',
    image: '/images/consultation.jpg',
    imageAlt: 'Business Meeting',
    body: 'Looking to develop your business but not sure where to turn? Need help planning or executing your next project? Let us guide you. Any organization can move forward with small incremental changes, but building for the future in today’s rapidly evolving environment means taking bold chances and making insightful decisions.',
  },
];

export default function Services() {
  return (
    <main>
      <div className="section-heading" style={{ paddingTop: 48 }}>
        <h1 className="h-display">Services</h1>
        <p className="subtitle">Exceeding Your Expectations</p>
      </div>
      <div className="sections">
        {SERVICES.map((s, i) => (
          <SplitSection
            key={s.title}
            image={s.image}
            imageAlt={s.imageAlt}
            priority={i === 0}
          >
            <div className="stack">
              <h2 className="h-section">{s.title}</h2>
              <p className="body-copy">{s.body}</p>
            </div>
          </SplitSection>
        ))}
      </div>
    </main>
  );
}
