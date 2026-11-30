import { useEffect, useRef, useState } from 'react'
import Reveal from './components/Reveal.jsx'
import { useLanguage } from './i18n.jsx'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
  )
}

function ProjectGallery({ images, imageAlt, previousLabel, nextLabel, viewPhotoLabel, closeLabel }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const dialogRef = useRef(null)
  const image = images[activeIndex]
  const currentImageAlt = `${imageAlt} ${activeIndex + 1}`

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (lightboxOpen && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('button')?.focus()
    } else if (!lightboxOpen && dialog.open) {
      dialog.close()
    }
  }, [lightboxOpen])

  useEffect(() => {
    if (!lightboxOpen || images.length < 2) return

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((index) => (index - 1 + images.length) % images.length)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((index) => (index + 1) % images.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [images.length, lightboxOpen])

  return (
    <div className="project-gallery">
      <button
        type="button"
        className="project-gallery-open"
        aria-label={`${viewPhotoLabel}: ${currentImageAlt}`}
        onClick={() => setLightboxOpen(true)}
      >
        <img src={image} alt={currentImageAlt} loading="lazy" />
      </button>
      {images.length > 1 && (
        <div className="project-gallery-controls">
          <button
            type="button"
            className="project-gallery-button"
            aria-label={previousLabel}
            onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <span className="project-gallery-count" aria-live="polite">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            className="project-gallery-button"
            aria-label={nextLabel}
            onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-label={currentImageAlt}
        onClose={() => setLightboxOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="project-lightbox-content">
          <button
            type="button"
            className="project-lightbox-close"
            aria-label={closeLabel}
            onClick={() => dialogRef.current?.close()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
          {images.length > 1 && (
            <button
              type="button"
              className="project-lightbox-nav project-lightbox-previous"
              aria-label={previousLabel}
              onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}
          <img src={image} alt={currentImageAlt} />
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="project-lightbox-nav project-lightbox-next"
                aria-label={nextLabel}
                onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <span className="project-lightbox-count" aria-live="polite">
                {activeIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>
      </dialog>
    </div>
  )
}

function CredentialViewer({ images, imageAlt, viewLabel, previousLabel, nextLabel, closeLabel }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const dialogRef = useRef(null)
  const currentImageAlt = `${imageAlt} ${activeIndex + 1}`

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (lightboxOpen && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('button')?.focus()
    } else if (!lightboxOpen && dialog.open) {
      dialog.close()
    }
  }, [lightboxOpen])

  useEffect(() => {
    if (!lightboxOpen || images.length < 2) return

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((index) => (index - 1 + images.length) % images.length)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((index) => (index + 1) % images.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [images.length, lightboxOpen])

  return (
    <>
      <button type="button" className="btn btn-ghost cert-credential-button" onClick={() => setLightboxOpen(true)}>
        {viewLabel}
      </button>
      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-label={imageAlt}
        onClose={() => setLightboxOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="project-lightbox-content">
          <button
            type="button"
            className="project-lightbox-close"
            aria-label={closeLabel}
            onClick={() => dialogRef.current?.close()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
          {images.length > 1 && (
            <button
              type="button"
              className="project-lightbox-nav project-lightbox-previous"
              aria-label={previousLabel}
              onClick={() => setActiveIndex((index) => (index - 1 + images.length) % images.length)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}
          <img src={images[activeIndex]} alt={currentImageAlt} />
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="project-lightbox-nav project-lightbox-next"
                aria-label={nextLabel}
                onClick={() => setActiveIndex((index) => (index + 1) % images.length)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <span className="project-lightbox-count" aria-live="polite">
                {activeIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}

function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0
      el.style.transform = `scaleX(${ratio})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />
}

const NAV_SECTIONS = ['home', 'about', 'skills', 'projects', 'certifications', 'contact']
const SECTION_NAV_ITEMS = [
  ['home', 'home'],
  ['about', 'about'],
  ['education', 'about'],
  ['skills', 'skills'],
  ['projects', 'projects'],
  ['certifications', 'certifications'],
  ['contact', 'contact'],
]

function useActiveSection() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 4
      if (atBottom) {
        setActive('contact')
        return
      }
      const offset = (document.querySelector('.nav')?.getBoundingClientRect().height ?? 0) + 16
      let current = 'home'
      for (const [id, navItem] of SECTION_NAV_ITEMS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = navItem
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('hashchange', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('hashchange', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return active
}

export default function App() {
  const { lang, content, setLanguage } = useLanguage()
  const activeSection = useActiveSection()
  const toggleLang = () => setLanguage(lang === 'en' ? 'id' : 'en')

  return (
    <>
      <ScrollProgress />
      <nav className="nav">
        <div className="nav-inner">
          <a className="nav-brand" href="#home">{content.nav.brand}</a>
          <ul className="nav-links">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a
                  className={`nav-link${activeSection === id ? ' active' : ''}`}
                  href={`#${id}`}
                  aria-current={activeSection === id ? 'page' : undefined}
                >
                  {content.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLang}
            aria-label={content.nav.langLabel}
            title={content.nav.langLabel}
          >
            {content.oppositeCode}
          </button>
        </div>
      </nav>

      <main className="wrap">
        {/* ============ HOME / HERO ============ */}
        <header className="hero" id="home">
          <div className="social-rail anim-load anim-pop d1">
            <a href="https://www.linkedin.com/in/alicia-septiani-13b100371" target="_blank" rel="noreferrer" aria-label={content.hero.linkedinLabel}>
              <LinkedInIcon />
            </a>
            <a href="mailto:aliciaseptiani00@gmail.com" aria-label={content.hero.emailLabel}>
              <MailIcon />
            </a>
            <a href="tel:081335353781" aria-label={content.hero.phoneLabel}>
              <PhoneIcon />
            </a>
          </div>

          <div>
            <h1 className="hero-name anim-load">{content.hero.name}</h1>
            <div className="hero-role anim-load d1">{content.hero.role}</div>
            <p className="hero-desc anim-load d2">{content.hero.desc}</p>
            <div className="hero-cta anim-load d3">
              <a className="btn btn-primary" href="mailto:aliciaseptiani00@gmail.com">
                {content.hero.cta} <SendIcon />
              </a>
            </div>
            <ul className="hero-meta">
              <li><span className="badge">{content.hero.metaGpa}</span></li>
              <li><span className="badge">{content.hero.metaLocation}</span></li>
              <li><span className="badge">{content.hero.metaSchool}</span></li>
              <li><span className="badge">{content.hero.metaNetwork}</span></li>
            </ul>
          </div>

          <div className="hero-photo-frame anim-load anim-fade d2">
            <img src="./profile.jpg" alt={content.hero.photoAlt} />
          </div>
        </header>

        {/* ============ ABOUT ============ */}
        <Reveal as="section" className="section" id="about">
          <div className="section-head">
            <div className="section-kicker anim-load">{content.about.kicker}</div>
            <h2 className="section-title">{content.about.title}</h2>
          </div>
          <div className="about-grid">
            <div>
              <p className="about-copy">{content.about.body}</p>
              <div className="stat-grid">
                <Reveal className="stat-card" delay={0} variant="scale">
                  <div className="stat-value">{content.about.statGpaValue}</div>
                  <div className="stat-label">{content.about.statGpaLabel}</div>
                </Reveal>
                <Reveal className="stat-card" delay={80} variant="scale">
                  <div className="stat-value">{content.about.statRolesValue}</div>
                  <div className="stat-label">{content.about.statRolesLabel}</div>
                </Reveal>
                <Reveal className="stat-card" delay={160} variant="scale">
                  <div className="stat-value">{content.about.statYearValue}</div>
                  <div className="stat-label">{content.about.statYearLabel}</div>
                </Reveal>
              </div>
            </div>
            <Reveal className="card" delay={120} variant="right">
              <div className="skill-group-title">{content.about.focusTitle}</div>
              <ul className="focus-list" style={{ margin: 0 }}>
                {content.about.focus.map((f, i) => (
                  <Reveal as="li" key={f.label} delay={i * 80} variant="right"><span>{f.label}</span>{f.desc}</Reveal>
                ))}
              </ul>
            </Reveal>
          </div>
        </Reveal>

        {/* ============ EDUCATION + EXPERIENCE ============ */}
        <Reveal as="section" className="section" id="education">
          <div className="section-head align-left">
            <div className="section-kicker">{content.about.educationTitle}</div>
            <h2 className="section-title">{content.about.school}</h2>
          </div>
          <div className="edu-card">
            <div className="edu-top">
              <div className="edu-school">{content.about.school}</div>
              <div className="edu-date">{content.about.date}</div>
            </div>
            <div className="edu-degree">{content.about.degree} · {content.about.gpa}</div>
            <div className="course-row">
              {content.about.courses.map((c) => <span className="badge" key={c}>{c}</span>)}
            </div>
          </div>

          <div className="section-head align-left">
            <div className="section-kicker">{content.about.experienceTitle}</div>
            <h2 className="section-title">{content.about.experienceTitle}</h2>
            <p className="section-lede">{content.about.experienceLede}</p>
          </div>
          <div className="timeline" style={{ marginTop: 16 }}>
            {content.about.items.map((item, i) => (
              <Reveal className="timeline-item" key={item.role + item.org} delay={Math.min(i * 60, 300)} variant="left">
                <div>
                  <div className="timeline-role">{item.role}</div>
                  <div className="timeline-org">{item.org}</div>
                </div>
                <div className="timeline-date">{item.date}</div>
                <ul className="timeline-bullets">
                  {item.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ============ SKILLS ============ */}
        <Reveal as="section" className="section" id="skills">
          <div className="section-head">
            <div className="section-kicker">{content.skills.kicker}</div>
            <h2 className="section-title">{content.skills.title}</h2>
            <p className="section-lede">{content.skills.lede}</p>
          </div>
          <div className="skills-grid">
            {content.skills.groups.map((g, i) => (
              <Reveal className="card" key={g.title} delay={i * 100} variant="scale">
                <div className="skill-group-title">{g.title}</div>
                <div className="chip-row">
                  {g.items.map((s) => <span className="badge" key={s}>{s}</span>)}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ============ PROJECTS ============ */}
        <Reveal as="section" className="section" id="projects">
          <div className="section-head">
            <div className="section-kicker">{content.projects.kicker}</div>
            <h2 className="section-title">{content.projects.title}</h2>
            <p className="section-lede">{content.projects.lede}</p>
          </div>
          <div className="projects-grid">
            {content.projects.items.map((p, i) => (
              <Reveal className="card" key={p.title} delay={(i % 2) * 100} variant={i % 2 === 0 ? 'left' : 'right'}>
                <ProjectGallery
                  images={p.images}
                  imageAlt={p.imageAlt}
                  previousLabel={content.projects.previousPhoto}
                  nextLabel={content.projects.nextPhoto}
                  viewPhotoLabel={content.projects.viewPhoto}
                  closeLabel={content.projects.closePhoto}
                />
                <div className="project-meta">
                  <span className="badge">{p.date}</span>
                  <span className="badge">{p.tag}</span>
                </div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc}</div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ============ CERTIFICATIONS ============ */}
        <Reveal as="section" className="section" id="certifications">
          <div className="section-head">
            <div className="section-kicker">{content.certifications.kicker}</div>
            <h2 className="section-title">{content.certifications.title}</h2>
            <p className="section-lede">{content.certifications.lede}</p>
          </div>
          <div className="cert-grid">
            {content.certifications.items.map((c, i) => (
              <Reveal className="cert-card" key={c.name} delay={i * 100} variant="scale">
                <div className="cert-logo">
                  <img src={c.logo} alt={c.logoAlt} loading="lazy" />
                </div>
                <div className="cert-body">
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                  <div className="cert-dates">
                    <span className="badge">{c.issued}</span>
                    <span className="badge">{c.expires}</span>
                  </div>
                  <CredentialViewer
                    images={c.credentialImages}
                    imageAlt={c.credentialAlt}
                    viewLabel={content.certifications.viewCredential}
                    previousLabel={content.certifications.previousCredential}
                    nextLabel={content.certifications.nextCredential}
                    closeLabel={content.certifications.closeCredential}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ============ CONTACT ============ */}
        <Reveal as="section" className="section" id="contact" variant="scale">
          <div className="contact-box">
            <div className="section-kicker">{content.contact.kicker}</div>
            <h2 className="section-title">{content.contact.title}</h2>
            <p>{content.contact.body}</p>
            <div className="contact-links">
              <a className="btn btn-primary" href="mailto:aliciaseptiani00@gmail.com">
                {content.contact.emailCta}
              </a>
              <a className="btn btn-ghost" href="tel:081335353781">{content.contact.phoneCta}</a>
              <a className="btn btn-ghost" href="https://www.linkedin.com/in/alicia-septiani-13b100371" target="_blank" rel="noreferrer">
                {content.contact.linkedinCta} ↗
              </a>
            </div>
          </div>
        </Reveal>
      </main>

      <footer>{content.footer}</footer>
    </>
  )
}
