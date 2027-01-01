import React, { useState, useEffect } from 'react'
import AyzeroxaChat from './AyzeroxaChat'
import NavMenu from './NavMenu'


// Icon for a social link label; unknown labels fall back to their text.
function socialIcon(label) {
  const common = { width: 22, height: 22, 'aria-hidden': true }
  if (label === 'WhatsApp') return (
    <svg viewBox="0 0 24 24" {...common} fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .2-1.6-.1-.4-.2-.9-.4-1.5-.8-2.7-1.1-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5l-.4.6c-.1.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3z"/></svg>
  )
  if (label === 'YouTube') return (
    <svg viewBox="0 0 24 24" {...common} fill="currentColor"><path d="M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C16.6 3.6 12 3.6 12 3.6s-4.6 0-7.7.3c-.5.1-1.5.1-2.4 1-.7.7-.9 2.3-.9 2.3S.8 9.1.8 11v1.9c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.3 7.6.3s4.6 0 7.7-.4c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8V11c0-1.9-.2-3.8-.2-3.8zM9.8 15.1V8.4l6.3 3.4-6.3 3.3z"/></svg>
  )
  if (label === 'Instagram') return (
    <svg viewBox="0 0 24 24" {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
  )
  if (label === 'Facebook') return (
    <svg viewBox="0 0 24 24" {...common} fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.6v3h2.8v8h3.1z"/></svg>
  )
  return null
}

export default function PublicSite({ content, theme, onToggleTheme }) {
  const { hero, stack, projects, coaching, coachingTopics, coachingPhotos, books, services, socialLinks, hire } = content
  const [showTop, setShowTop] = useState(false)
  // Home link: on the home page itself a plain "#/" click does nothing
  // visible, so scroll back to the top instead.
  function goHome(e) {
    if (window.location.hash === '#/' || window.location.hash === '') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={theme === 'light' ? 'page light' : 'page'}>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#/" onClick={goHome} aria-label="Home" title="Home">
            {hero.logo_url && <img className="logo" src={hero.logo_url} alt="AXAT logo" />}
            <span className="brand-name">Ayzeroxa Technologies</span>
          </a>
          <div className="nav-actions">
            <button type="button" className="theme-toggle" onClick={onToggleTheme}>
              {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
            </button>
            <NavMenu links={[
              { href: '#/', label: 'Home', onClick: goHome },
              { href: '#about', label: 'About' },
              { href: '#software', label: 'Software' },
              { href: '#coaching', label: 'Coaching' },
              { href: '#books', label: 'Books' },
              { href: '#/blog', label: 'Blog' },
              { href: '#hire', label: 'Hire us' },
            ]} />
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>Learn, Build &amp; Impact</h1>
          <p className="hero-tagline">Personalizing the code</p>
          <p className="brand-tag">{hero.brand_tag}</p>
          <article className="youtube-advert tech-comic-advert" aria-label="Tech Comic Relief by Engr. Mudi on YouTube">
            <div className="youtube-advert-icon" aria-hidden="true">▶</div>
            <div className="youtube-advert-copy">
              <p className="youtube-advert-kicker">Engr. Mudi on YouTube</p>
              <h2>Tech Comic Relief</h2>
              <p>Tech comedy and coding Shorts from real work life, including Interview Diaries, Hello World and One Small Change. Watch, laugh and learn.</p>
              <p className="buy-row">
                <a className="btn youtube-advert-btn" href="https://www.youtube.com/@EngrMudi/shorts" target="_blank" rel="noreferrer">Watch Shorts</a>
                <a className="btn secondary" href="https://www.youtube.com/@EngrMudi?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe on YouTube</a>
              </p>
            </div>
          </article>
          <article className="youtube-advert kids-advert" aria-label="Ed and El Kids on YouTube">
            <div className="youtube-advert-icon kids-icon" aria-hidden="true">★</div>
            <div className="youtube-advert-copy">
              <p className="youtube-advert-kicker">For parents and little learners</p>
              <h2>Ed &amp; El Kids</h2>
              <p>Fun learning cartoons for ages 3 to 7. Counting, colours, shapes, simple maths, manners and short stories.</p>
              <p className="buy-row">
                <a className="btn kids-advert-btn" href="https://www.youtube.com/@EdAndElKids" target="_blank" rel="noreferrer">Watch Ed &amp; El Kids</a>
                <a className="btn secondary" href="https://www.youtube.com/@EdAndElKids?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe for Kids Lessons</a>
              </p>
            </div>
          </article>
          <p className="hero-sub">Software developer and author.</p>
        </section>

        <section className="section" id="about">
          <h2>About</h2>
          <p>{content.about && content.about.body ? content.about.body : 'Ayzeroxa Technologies builds software and tutors people from no tech background to fullstack developers. We started in 2023, and our founder is Osemudiamen Ayo-Okhiria.'}</p>
        </section>

        <section className="section">
          <h2>Stack</h2>
          <div className="stack">
            {stack.map((item) => (
              <span className="chip" key={item.id}>{item.label}</span>
            ))}
          </div>
        </section>

        <section className="section" id="software">
          <h2>Software &amp; Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.id}>
                {p.image_url && <img className="project-img" src={p.image_url} alt={`${p.title} screenshot`} />}
                <h3>{p.title}</h3>
                {p.tagline && <p className="tagline">{p.tagline}</p>}
                <p>{p.description}</p>
                <p>
                  <span className={p.status === 'LIVE' ? 'badge live' : 'badge soon'}>{p.status}</span>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="coaching">
          <h2>Coaching</h2>
          <p>{coaching.body}</p>
          <h3>What we coach</h3>
          <div className="stack">
            {coachingTopics.map((t) => (
              <span className="chip" key={t.id}>{t.label}</span>
            ))}
          </div>
          <p>You can also learn any software language on my stack.</p>
          {coaching.note && <p className="note-box">{coaching.note}</p>}
          <div className="grid">
            {coachingPhotos.map((ph) => (
              <figure className="photo" key={ph.id}>
                <img src={ph.image_url} alt={ph.caption || 'Coaching photo'} />
                {ph.caption && <figcaption>{ph.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>

        <section className="section" id="books">
          <h2>Books</h2>
          <div className="grid">
            {books.map((b) => (
              <article className="card" key={b.id}>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
                <p className="price">{b.price_label}</p>
                {b.coming_soon ? (
                  <p><span className="badge soon">COMING SOON</span></p>
                ) : (
                  <p className="buy-row">
                    {b.selar_url && (
                      <a className="btn" href={b.selar_url} target="_blank" rel="noreferrer">Buy on Selar</a>
                    )}
                    {b.paystack_url && (
                      <a className="btn secondary" href={b.paystack_url} target="_blank" rel="noreferrer">Buy on Paystack</a>
                    )}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="hire">
          <h2>Hire us</h2>
          <p>{hire.body.replace(/\s*We also tutor the following:\s*$/, '')}</p>
          <div className="grid">
            <article className="card">
              <img className="project-img" src="/assets/passport-service.svg" alt="Passport application assistance in Lagos" />
              <h3>Passport Application Assistance</h3>
              <p>Fresh passport and renewal assistance in Lagos. We help you check your documents, fill the form correctly and book your appointment, so you avoid mistakes that cause delays.</p>
              <p>Official Nigeria Immigration Service fee is paid by you on the NIS portal. Our service fee is separate. Enquire on WhatsApp. No faster or approval guarantee.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178" target="_blank" rel="noreferrer">Enquire on WhatsApp 08134882178</a>
              </p>
            </article>
            <article className="card">
              <div className="service-gallery" aria-label="Weighing scales and weighbridge gallery">
                <figure><img src="/assets/platform-scale.svg" alt="Platform weighing scale" /><figcaption>Platform scale</figcaption></figure>
                <figure><img src="/assets/tabletop-scale.svg" alt="Tabletop weighing scale" /><figcaption>Tabletop scale</figcaption></figure>
                <figure><img src="/assets/truck-weighbridge.svg" alt="Truck on a weighbridge" /><figcaption>Truck weighbridge</figcaption></figure>
              </div>
              <h3>Weighing Scales &amp; Weighbridges</h3>
              <p>Need a good, reliable weighing scale or weighbridge for your business? We help with supply and installation of platform scales, tabletop scales and truck weighbridges.</p>
              <p>We also offer repair and calibration, backed by hands-on experience at Avery Nigeria Limited, where this is the work we do.</p>
              <p>Price depends on the equipment and your site. Enquire on WhatsApp.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178" target="_blank" rel="noreferrer">Enquire on WhatsApp 08134882178</a>
              </p>
            </article>
            <article className="card">
              <div className="service-gallery" aria-label="Marking and coding machines gallery">
                <figure><img src="/assets/ec-jet-handheld.svg" alt="EC-JET handheld marking printer" /><figcaption>EC-JET handheld printer</figcaption></figure>
                <figure><img src="/assets/ec-jet-2000.svg" alt="EC-JET2000 industrial marking machine" /><figcaption>EC-JET2000 marking machine</figcaption></figure>
              </div>
              <h3>Marking &amp; Coding Machines</h3>
              <p>Marking machines for your products and packaging, from handheld printers to industrial coding machines for date, batch and product marking.</p>
              <p>We help you choose the right machine for your production line, backed by hands-on experience at Avery Nigeria Limited.</p>
              <p>Price depends on the machine you need. Enquire on WhatsApp.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178" target="_blank" rel="noreferrer">Enquire on WhatsApp 08134882178</a>
              </p>
            </article>
          </div>
          <h3>Coaching</h3>
          <div className="grid coaching-grid">
            <article className="card coaching-card">
              <div className="coaching-icon" aria-hidden="true">✦</div>
              <h3>AI to Build Things</h3>
              <p>Learn how to use AI to plan, code, test and ship real projects, step by step.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178?text=Hello%2C%20I%20want%20to%20enquire%20about%20AI%20coaching" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              </p>
            </article>
            <article className="card coaching-card">
              <div className="coaching-icon" aria-hidden="true">◈</div>
              <h3>Front-End Development</h3>
              <p>Build clean, responsive websites with HTML, CSS, JavaScript and React.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178?text=Hello%2C%20I%20want%20to%20enquire%20about%20Front-End%20Development%20coaching" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              </p>
            </article>
            <article className="card coaching-card">
              <div className="coaching-icon" aria-hidden="true">⬢</div>
              <h3>Back-End Development</h3>
              <p>Build APIs, databases and secure servers that power real applications.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178?text=Hello%2C%20I%20want%20to%20enquire%20about%20Back-End%20Development%20coaching" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              </p>
            </article>
            <article className="card coaching-card">
              <div className="coaching-icon" aria-hidden="true">▣</div>
              <h3>Mobile Development</h3>
              <p>Build Android and iOS apps with Flutter from one codebase.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178?text=Hello%2C%20I%20want%20to%20enquire%20about%20Mobile%20Development%20coaching" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              </p>
            </article>
            <article className="card coaching-card">
              <div className="coaching-icon" aria-hidden="true">◎</div>
              <h3>Machine Learning</h3>
              <p>Use Python and data to train, test and deploy practical machine learning models.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178?text=Hello%2C%20I%20want%20to%20enquire%20about%20Machine%20Learning%20coaching" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              </p>
            </article>
            <article className="card coaching-card">
              <div className="coaching-icon" aria-hidden="true">∞</div>
              <h3>Internet Computer App Development</h3>
              <p>Build and deploy decentralized apps with Motoko and Internet Computer canisters.</p>
              <p className="buy-row">
                <a className="btn" href="https://wa.me/2348134882178?text=Hello%2C%20I%20want%20to%20enquire%20about%20Internet%20Computer%20App%20Development%20coaching" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              </p>
            </article>
          </div>
          <h3 className="contact-title">Contact</h3>
          <p className="buy-row">
            {socialLinks.map((l) => {
              const icon = socialIcon(l.label)
              return (
                <a className={icon ? 'btn secondary social-icon' : 'btn secondary'} key={l.id} href={l.url} target="_blank" rel="noreferrer" aria-label={l.label} title={l.label}>{icon || l.label}</a>
              )
            })}
          </p>
          <div className="contact-cards">
            <a className="contact-card" href="mailto:engr.mudi@ayzeroxa.com.ng">
              <span className="contact-icon direct" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
              </span>
              <span className="contact-text"><span className="contact-label">Direct</span><span className="contact-email">engr.mudi@ayzeroxa.com.ng</span></span>
            </a>
            <a className="contact-card" href="mailto:info@ayzeroxa.com.ng">
              <span className="contact-icon general" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              </span>
              <span className="contact-text"><span className="contact-label">General enquiries</span><span className="contact-email">info@ayzeroxa.com.ng</span></span>
            </a>
            <a className="contact-card" href="mailto:support@ayzeroxa.com.ng">
              <span className="contact-icon support" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
              </span>
              <span className="contact-text"><span className="contact-label">Support</span><span className="contact-email">support@ayzeroxa.com.ng</span></span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Ayzeroxa Technologies. All rights reserved.</p>
      </footer>

      <a className="whatsapp-float" href="https://wa.me/2348075421099" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .2-1.6-.1-.4-.2-.9-.4-1.5-.8-2.7-1.1-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5l-.4.6c-.1.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3z"/></svg></a>
      {showTop && (
        <button type="button" className="to-top-float" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>
      )}
      <AyzeroxaChat content={content} />
    </div>
  )
}
