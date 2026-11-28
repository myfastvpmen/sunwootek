import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { content, EMAIL } from '@/lib/content';
import { Icon } from './Icons';

function Lines({ lines }) {
  return lines.map((line, i) => (
    <span key={line}>
      {i > 0 && <br />}
      {line}
    </span>
  ));
}

export default function HomePage({ lang }) {
  const c = content[lang];

  return (
    <div lang={c.lang}>
      <header>
        <div className="wrap bar">
          <a className="brand" href="#top" aria-label="SUNWOO TEK">
            <Image src={asset('/images/sunwoo-tek-logo.png')} alt="" width={40} height={41} priority />
            <span>SUNWOO TEK</span>
          </a>
          <nav>
            {c.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <Link className="lang" href={c.switchLang.href} lang={c.switchLang.lang}>
              {c.switchLang.label}
            </Link>
            <a className="contactbtn" href="#contact">
              {c.contactButton}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section
          className="hero"
          style={{ '--hero-image': `url("${asset('/images/hangar.jpg')}")` }}
        >
          <div className="wrap heroInner">
            <div className="over light">AVIATION CONSULTING</div>
            <h1>
              <Lines lines={c.hero.title} />
            </h1>
            <p>
              <Lines lines={c.hero.text} />
            </p>
            <div className="ctas">
              <a className="primary" href="#expertise">
                {c.hero.cta}
              </a>
              <a className="ghost" href="#contact">
                {c.hero.secondary}
              </a>
            </div>
          </div>
        </section>

        <section className="facts" aria-label="SUNWOO TEK">
          <div className="wrap factsInner">
            {c.hero.facts.map((f) => (
              <div key={f.value}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="expertise" className="wrap section">
          <div className="over">OUR EXPERTISE</div>
          <h2>{c.expertise.title}</h2>
          <p className="lead">{c.expertise.lead}</p>
          <div className="grid">
            {c.expertise.items.map((item) => (
              <article key={item.tag}>
                <Icon name={item.icon} />
                <small>{item.tag}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul className="scope">
                  {item.scope.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="partners" className="wrap section">
          <div className="over">WHO WE SERVE</div>
          <h2>{c.partners.title}</h2>
          <p className="lead">{c.partners.lead}</p>
          <div className="audience">
            {c.partners.groups.map((g) => (
              <div key={g.tag}>
                <small>{g.tag}</small>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <ul className="checks">
                  {g.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="dark">
          <div className="wrap split">
            <div>
              <div className="over light">OUR COMPANY</div>
              <h2>
                <Lines lines={c.about.title} />
              </h2>
            </div>
            <div>
              <p>{c.about.text}</p>
              <ul className="aboutPoints">
                {c.about.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="approach" className="wrap section split">
          <div>
            <div className="over">OUR APPROACH</div>
            <h2>{c.approach.title}</h2>
          </div>
          <div className="steps">
            {c.approach.steps.map((step, i) => (
              <div key={step.title}>
                <span className="stepNo">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <div className="wrap split">
            <div>
              <div className="over">CONTACT</div>
              <h2>{c.contact.title}</h2>
              <p>{c.contact.text}</p>
              <p className="checkTitle">{c.contact.checklistTitle}</p>
              <ul className="checks">
                {c.contact.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="contactInfo">
              <a
                className="email"
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(c.contact.mailSubject)}`}
              >
                {EMAIL}
              </a>
              <ul className="offices">
                {c.contact.offices.map((o) => (
                  <li key={o.label} className={o.primary ? 'primaryOffice' : undefined}>
                    <b>{o.label}</b>
                    {o.address}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footInfo">
            <b>SUNWOO TEK CORP.</b>
            <span>{c.contact.footerAddress}</span>
          </div>
          <span>© 2026 SUNWOO TEK CORP.</span>
        </div>
      </footer>
    </div>
  );
}
