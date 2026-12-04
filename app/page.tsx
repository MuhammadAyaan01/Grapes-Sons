'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useRef, useState } from 'react';

const services = [
  { number: '01', title: 'Site Preparation', text: 'Thoughtful clearing, grading, drainage, and groundwork that sets the entire build up for success.' },
  { number: '02', title: 'Road Building', text: 'Durable access and road construction shaped for mountain terrain, weather, and long-term use.' },
  { number: '03', title: 'Foundation Excavation', text: 'Accurate excavation and site coordination for residential and commercial foundations.' },
  { number: '04', title: 'Septic Systems', text: 'New septic system installation and repair of existing systems across challenging sites.' },
  { number: '05', title: 'Water & Sewer', text: 'Water and sewer service, subdivision infrastructure, and utility trenching.' },
  { number: '06', title: 'Demolition', text: 'Controlled demolition and site cleanup completed with care for what comes next.' },
];

const trust = ['Skilled operators', 'Clear communication', 'Written estimates', 'Built for mountain terrain'];

export default function Home() {
  const [status, setStatus] = useState('');
  const [project, setProject] = useState('');
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = main.current?.querySelectorAll('[data-reveal]');
    if (!targets || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.18 });

    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  function submitEstimate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Estimate request from ${data.get('name')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nProject location: ${data.get('location')}\nProject type: ${data.get('project')}\n\nDetails:\n${data.get('details')}`,
    );
    setStatus('Your email app is opening with the request ready to send.');
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  return (
    <main ref={main}>
      <div className="reading-progress" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Grapes and Sons Excavating home">
          <span className="logo-crop" aria-hidden="true" />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a><a href="#work">Our work</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="tel:3035821131">Call Colorado</a>
        <details className="mobile-menu" onKeyDown={event => {
          if (event.key !== 'Escape' || !event.currentTarget.open) return;
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary')?.focus();
        }}>
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation" onClick={event => {
            if (event.target instanceof HTMLElement && event.target.closest('a')) {
              event.currentTarget.closest('details')?.removeAttribute('open');
            }
          }}>
            <a href="#services">Services</a><a href="#work">Our work</a><a href="#about">About</a><a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <Image src="/project-commercial.jpg" alt="Grapes and Sons excavators at a mountain job site" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" /><div className="hero-grid" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Colorado Rockies · Southeastern Wyoming</p>
          <h1>Built from<br />the ground <em>up.</em></h1>
          <p className="hero-copy">Full-service excavation delivered with experienced hands, honest communication, and first-class results.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Request an estimate <span>↗</span></a>
            <a className="button button-ghost" href="#work">View our work</a>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>01</span><strong>We sculpt<br />the earth</strong></div>
        <a className="scroll-cue" href="#services">Scroll to explore <span>↓</span></a>
      </section>

      <section className="service-rail" aria-label="Core services">
        <p>Site preparation</p><span>◆</span><p>Road building</p><span>◆</span><p>Foundation excavation</p><span>◆</span><p>Septic systems</p>
      </section>

      <section className="services section" id="services">
        <div className="section-heading" data-reveal>
          <div><p className="kicker">What we do</p><h2>Earthwork with<br /><em>purpose.</em></h2></div>
          <p className="section-intro">From the first cut to final grade, our work is grounded in preparation, precision, and respect for the land.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-item" key={service.number} data-reveal>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#estimate" onClick={() => setProject(service.title)} aria-label={`Request an estimate for ${service.title}`}>Discuss your project <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-copy" data-reveal>
          <p className="kicker kicker-light">Selected work</p>
          <h2>Mountain-ready.<br /><em>Site-proven.</em></h2>
          <p>Our equipment and crews are at home on demanding sites—from new residential foundations to commercial site work and infrastructure.</p>
          <div className="work-tags"><span>Residential</span><span>Commercial</span><span>Septic</span></div>
        </div>
        <figure className="work-image work-image-main" data-reveal>
          <Image src="/project-residential.jpg" alt="Excavator working in snowy mountain terrain" fill sizes="(max-width: 900px) 100vw, 60vw" />
          <figcaption><b>Built for the terrain</b><span>Colorado Rockies</span></figcaption>
        </figure>
        <figure className="work-image work-image-secondary" data-reveal>
          <Image src="/project-commercial.jpg" alt="Multiple excavators prepared for site work" fill sizes="(max-width: 900px) 100vw, 38vw" />
          <figcaption><b>The right fleet</b><span>For the work ahead</span></figcaption>
        </figure>
      </section>

      <section className="about section" id="about">
        <div className="about-mark" aria-hidden="true">G&S</div>
        <div className="about-copy" data-reveal>
          <p className="kicker">First-class excavation</p>
          <h2>We really dig<br /><em>what we do.</em></h2>
          <p className="lead">The first and most important decision of any building project is selecting the right excavation company.</p>
          <p>Grapes & Sons Excavating takes pride in doing the job—and your project—the right way. That means skilled work, friendly faces, clear expectations, and a prompt timeline.</p>
          <a className="text-link" href="#contact">Meet the team for your project <span>↗</span></a>
        </div>
      </section>

      <section className="trust-section">
        <div className="trust-top" data-reveal>
          <p className="kicker kicker-light">Why Grapes & Sons</p>
          <h2>Higher standards.<br /><em>Better groundwork.</em></h2>
        </div>
        <div className="trust-grid">
          {trust.map((item, index) => <article key={item} data-reveal><span>0{index + 1}</span><h3>{item}</h3></article>)}
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy" data-reveal>
          <p className="kicker">Start a conversation</p>
          <h2>Let’s move some<br /><em>earth.</em></h2>
          <p>Tell us where you’re building and what the site needs. We’ll start with a short meet and greet, then provide a free written estimate.</p>
          <div className="phone-cards">
            <a href="tel:3035821131"><small>Colorado location</small><strong>303-582-1131</strong></a>
            <a href="tel:3073310068"><small>Wyoming location</small><strong>307-331-0068</strong></a>
          </div>
        </div>
        <form id="estimate" className="estimate-form" onSubmit={submitEstimate}>
          <div className="field-row">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
          </div>
          <label>Project location<input name="location" autoComplete="street-address" required /></label>
          <label>Project type
            <select name="project" value={project} onChange={event => setProject(event.currentTarget.value)} required>
              <option value="" disabled>Select a service</option>
              {services.map((service) => <option key={service.title}>{service.title}</option>)}
            </select>
          </label>
          <label>Tell us about the site<textarea name="details" rows={4} required /></label>
          <button className="button button-primary" type="submit">Prepare estimate request <span>↗</span></button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </section>

      <footer>
        <div className="footer-brand"><span className="logo-crop" aria-hidden="true" /></div>
        <p>Full-service excavation for the Colorado Rockies and southeastern Wyoming.</p>
        <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <small>© 2026 Grapes & Sons Excavating LLC. All rights reserved.</small>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Grapes & Sons Excavating LLC',
        url: 'https://www.grapesandsons.com/', telephone: ['+1-303-582-1131', '+1-307-331-0068'],
        areaServed: ['Colorado Rockies', 'Southeastern Wyoming'],
        description: 'Full-service excavation company serving the Colorado Rockies and southeastern Wyoming.',
      }) }} />
    </main>
  );
}
