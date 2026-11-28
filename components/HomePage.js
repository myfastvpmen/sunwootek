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
            <a className="primary" href="#expertise">
              {c.hero.cta}
            </a>
          </div>
        </section>

        <section id="expertise" className="wrap section">
          <div className="over">OUR EXPERTISE</div>
          <h2>{c.expertise.title}</h2>
          <div className="grid">
            {c.expertise.items.map((item) => (
              <article key={item.tag}>
                <Icon name={item.icon} />
                <small>{item.tag}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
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
            <p>{c.about.text}</p>
          </div>
        </section>

        <section id="approach" className="wrap section split">
          <div>
            <div className="over">OUR APPROACH</div>
            <h2>{c.approach.title}</h2>
          </div>
          <div className="steps">
            {c.approach.steps.map((step) => (
              <div key={step.title}>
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
            </div>
            <div className="contactInfo">
              <a className="email" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <ul className="offices">
                {c.contact.offices.map((o) => (
                  <li key={o.label}>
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
          <b>SUNWOO TEK CORP.</b>
          <span>© 2026 SUNWOO TEK CORP.</span>
        </div>
      </footer>
    </div>
  );
}
