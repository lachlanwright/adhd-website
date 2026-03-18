import { useMemo, useState, useEffect, useCallback } from 'react'
import type { FormEvent } from 'react'

/* ═══════ Data ═══════ */

type Resource = {
  title: string
  audience: string
  type: 'Guide' | 'Video' | 'Program'
  membersOnly?: boolean
  description: string
}

const resources: Resource[] = [
  { title: 'Understanding ADHD in Australia', audience: 'General', type: 'Guide', description: 'A comprehensive introduction to ADHD, its impact, and available pathways across Australia.' },
  { title: 'ADHD Support for Adults', audience: 'Adults', type: 'Guide', description: 'Practical strategies for managing work, relationships, and daily life as an adult with ADHD.' },
  { title: 'Parents and Caregivers Starter Pack', audience: 'Parents', type: 'Guide', description: 'Essential knowledge and first steps for parents who suspect or know their child has ADHD.' },
  { title: 'Teen and Young Adult Wellbeing', audience: 'Youth', type: 'Video', description: 'Video series covering emotional regulation, study skills, and building confidence.' },
  { title: 'OnTrac Group Therapy Overview', audience: 'Families', type: 'Program', description: 'Learn about our evidence-based group therapy programs for children, teens, and adults.' },
  { title: 'Workshop Replay: Emotional Regulation', audience: 'Members', type: 'Video', membersOnly: true, description: 'Recorded workshop on managing emotional overwhelm with practical CBT techniques.' },
  { title: 'Executive Function Toolkit', audience: 'Members', type: 'Guide', membersOnly: true, description: 'Downloadable planning templates and strategy guides for executive function support.' },
  { title: 'ADHD and the NDIS', audience: 'General', type: 'Guide', description: 'How to navigate the National Disability Insurance Scheme for ADHD-related support.' },
]

const serviceCards = [
  { name: 'National ADHD Helpline', icon: '📞', desc: 'Speak with trained counsellors and coaches for guidance, referrals, and pathway support.', color: 'rgba(79, 70, 229, 0.1)' },
  { name: 'ADHD Screening', icon: '🔬', desc: 'Screening services for children and adults to determine if further assessment is recommended.', color: 'rgba(6, 182, 212, 0.1)' },
  { name: 'Counselling & Psychology', icon: '🧠', desc: 'Access to qualified psychologists and counsellors specialising in ADHD management.', color: 'rgba(16, 185, 129, 0.1)' },
  { name: 'OnTrac Group Programs', icon: '👥', desc: 'Structured CBT-based group therapy for teens, adults, and parents delivered via telehealth.', color: 'rgba(124, 58, 237, 0.1)' },
]

const eventItems = [
  { name: 'ADHD Information Session', date: 'Wed 25 Mar', time: '7:00 PM AEDT', price: 'Free', spots: '42 spots left' },
  { name: 'Parent & Caregiver Workshop', date: 'Sat 29 Mar', time: '10:00 AM AEDT', price: '$30', spots: '18 spots left' },
  { name: 'Adult ADHD Skills Group', date: 'Monthly', time: '6:30 PM AEDT', price: '$70', spots: 'Enrolling now' },
]

type Page = 'home' | 'portal'
const storageKey = 'adhd_demo_member'

const navItems: { href: string; label: string }[] = [
  { href: '#adhd-info', label: 'ADHD Info' },
  { href: '#services', label: 'Services' },
  { href: '#resources', label: 'Resources' },
  { href: '#events', label: 'Events' },
  { href: '#get-involved', label: 'Get Involved' },
  { href: '#contact', label: 'Contact' },
]

/* ═══════ App ═══════ */

export default function App() {
  const [page, setPage] = useState<Page>(() =>
    window.location.hash === '#portal' ? 'portal' : 'home'
  )
  const [memberName, setMemberName] = useState<string>(
    () => localStorage.getItem(storageKey) ?? ''
  )

  const navigate = useCallback((p: Page) => {
    setPage(p)
    window.location.hash = p === 'portal' ? '#portal' : ''
    window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const onHash = () => {
      setPage(window.location.hash === '#portal' ? 'portal' : 'home')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const signIn = (name: string) => {
    setMemberName(name)
    localStorage.setItem(storageKey, name)
  }

  const signOut = () => {
    setMemberName('')
    localStorage.removeItem(storageKey)
    navigate('home')
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <Header page={page} navigate={navigate} memberName={memberName} signOut={signOut} />

      <main id="main-content">
        {page === 'home' ? (
          <HomePage navigate={navigate} memberName={memberName} />
        ) : (
          <PortalPage memberName={memberName} signIn={signIn} signOut={signOut} />
        )}
      </main>

      <Footer navigate={navigate} />
    </>
  )
}

/* ═══════ Header ═══════ */

function Header({ page, navigate, memberName, signOut }: {
  page: Page
  navigate: (p: Page) => void
  memberName: string
  signOut: () => void
}) {
  return (
    <header className="site-header">
      <div className="container header-row">
        <a href="#" className="brand" onClick={(e) => { e.preventDefault(); navigate('home') }}>
          <span className="brand-diamond"><span className="brand-diamond-inner">A</span></span>
          ADHD Foundation
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-list">
            {page === 'home' ? (
              navItems.map((item) => (
                <li key={item.href}><a href={item.href}>{item.label}</a></li>
              ))
            ) : (
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('home') }}>← Back to site</a></li>
            )}
            <li>
              <a
                href="#portal"
                className={page === 'portal' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); navigate('portal') }}
              >
                {memberName ? '👤 My Portal' : '🔑 Member Portal'}
              </a>
            </li>
          </ul>
        </nav>

        <div className="utility-actions">
          {memberName ? (
            <button className="btn ghost" onClick={signOut}>Sign out</button>
          ) : null}
          <a className="btn donate" href={page === 'home' ? '#get-involved' : '#'} onClick={page !== 'home' ? (e) => { e.preventDefault(); navigate('home') } : undefined}>
            ❤️ Donate
          </a>
        </div>
      </div>
    </header>
  )
}

/* ═══════ Home Page ═══════ */

function HomePage({ navigate, memberName }: { navigate: (p: Page) => void; memberName: string }) {
  const [query, setQuery] = useState('')

  const filteredResources = useMemo(() => {
    const lowered = query.toLowerCase()
    return resources.filter((r) => {
      const match = !lowered || r.title.toLowerCase().includes(lowered) || r.audience.toLowerCase().includes(lowered) || r.type.toLowerCase().includes(lowered)
      const canView = memberName || !r.membersOnly
      return match && canView
    })
  }, [memberName, query])

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">National ADHD Support</span>
            <h1>
              Empowering lives through <span>personalised ADHD support</span>
            </h1>
            <p className="lead">
              Australia's leading ADHD charity — connecting individuals and families
              with information, services, and community. One integrated experience,
              designed for everyone.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#services">Find support services</a>
              <a className="btn secondary" href="#portal" onClick={(e) => { e.preventDefault(); navigate('portal') }}>
                {memberName ? 'Open my portal' : 'Member portal'}
              </a>
            </div>
          </div>
          <aside className="trust-panel" aria-label="Trust signals">
            <h2>Why people trust us</h2>
            <ul>
              {[
                { icon: '🏛️', color: 'rgba(79, 70, 229, 0.1)', text: 'ACNC registered charity with DGR status' },
                { icon: '🤝', color: 'rgba(16, 185, 129, 0.1)', text: '14,000+ individuals and families supported annually' },
                { icon: '🇦🇺', color: 'rgba(6, 182, 212, 0.1)', text: '100% volunteer-run, community-funded' },
                { icon: '♿', color: 'rgba(245, 158, 11, 0.1)', text: 'Accessible by design — WCAG 2.2 AA target' },
              ].map((t) => (
                <li key={t.text}>
                  <span className="trust-icon" style={{ background: t.color }}>{t.icon}</span>
                  {t.text}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Stats */}
      <section className="stat-bar" aria-label="Key statistics">
        <div className="container">
          <div className="stat-grid">
            {[
              { num: '14,000+', label: 'People supported annually' },
              { num: '10,000+', label: 'Helpline enquiries per year' },
              { num: '1,300+', label: 'National ADHD Helpline number' },
              { num: '100%', label: 'Volunteer operated' },
            ].map((s) => (
              <div key={s.label}>
                <div className="stat-number">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADHD Info */}
      <section id="adhd-info" className="section">
        <div className="container">
          <h2>ADHD information pathways</h2>
          <p className="section-subtitle">Clear, plain-English guidance with practical next steps — tailored to who you are and what you need.</p>
          <div className="card-grid">
            {[
              { title: 'Understanding ADHD', icon: '📖', color: 'rgba(79, 70, 229, 0.1)', desc: 'What ADHD is, how it presents, and the latest clinical guidelines in Australia.' },
              { title: 'Adults with ADHD', icon: '🧑', color: 'rgba(124, 58, 237, 0.1)', desc: 'Diagnosis pathways, treatment options, medication, and daily management strategies.' },
              { title: 'Parents & caregivers', icon: '👨‍👩‍👧', color: 'rgba(16, 185, 129, 0.1)', desc: 'Supporting your child at home, school, and through clinical pathways.' },
              { title: 'Teens & young adults', icon: '🎓', color: 'rgba(6, 182, 212, 0.1)', desc: 'Building confidence, study skills, and independence with ADHD.' },
            ].map((item) => (
              <article key={item.title} className="card">
                <div className="card-icon" style={{ background: item.color }}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="#contact">Learn more</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section alt">
        <div className="container">
          <h2>Services and programs</h2>
          <p className="section-subtitle">Structured support with clear eligibility, expected outcomes, and next-step actions.</p>
          <div className="card-grid">
            {serviceCards.map((s) => (
              <article key={s.name} className="card">
                <div className="card-icon" style={{ background: s.color }}>{s.icon}</div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <a href="#contact">Enquire now</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section id="resources" className="section">
        <div className="container">
          <h2>Resources</h2>
          <p className="section-subtitle">Guides, videos, and programs — searchable and filtered by audience.</p>
          <div className="search-bar">
            <label htmlFor="resource-search" className="form-label">Search resources</label>
            <input
              id="resource-search"
              className="input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: adults, parents, regulation, video"
            />
          </div>
          <div className="card-grid trio">
            {filteredResources.map((r) => (
              <article key={r.title} className="card">
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className={`tag ${r.type.toLowerCase()}`}>{r.type}</span>
                  {r.membersOnly && <span className="tag members">Members</span>}
                </div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
              </article>
            ))}
            {filteredResources.length === 0 && (
              <p style={{ gridColumn: '1/-1', color: 'var(--text-muted)' }}>No resources match your search.</p>
            )}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="section alt">
        <div className="container">
          <h2>Upcoming events</h2>
          <p className="section-subtitle">Workshops, webinars, and information sessions — online and across Australia.</p>
          <div className="card-grid trio">
            {eventItems.map((ev) => (
              <article key={ev.name} className="card">
                <div className="card-icon" style={{ background: 'rgba(244, 63, 94, 0.1)' }}>📅</div>
                <h3>{ev.name}</h3>
                <p>{ev.date} · {ev.time}</p>
                <p style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                  <strong style={{ color: 'var(--indigo)' }}>{ev.price}</strong>
                  <span style={{ fontSize: '0.82rem' }}>{ev.spots}</span>
                </p>
                <a href="#contact">Register</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section id="get-involved" className="section">
        <div className="container">
          <h2>Get involved</h2>
          <p className="section-subtitle">Every contribution helps — whether time, expertise, or funding.</p>
          <div className="card-grid">
            {[
              { title: 'Donate', icon: '❤️', color: 'rgba(244, 63, 94, 0.1)', desc: 'Tax-deductible donations over $2. Help us support 14,000+ Australians annually.' },
              { title: 'Volunteer', icon: '🙋', color: 'rgba(79, 70, 229, 0.1)', desc: 'Join our team of passionate volunteers making a real difference.' },
              { title: 'Partner with us', icon: '🤝', color: 'rgba(16, 185, 129, 0.1)', desc: 'Corporate, clinical, and community partnerships welcome.' },
              { title: 'Media enquiries', icon: '📰', color: 'rgba(6, 182, 212, 0.1)', desc: 'Press, interviews, and media collaboration.' },
            ].map((item) => (
              <article key={item.title} className="card">
                <div className="card-icon" style={{ background: item.color }}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="#contact">Continue</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section alt">
        <div className="container">
          <h2>Contact and support</h2>
          <p className="section-subtitle">National ADHD Helpline: <strong style={{ color: 'var(--indigo)' }}>1300 39 39 19</strong></p>
          <form className="panel form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="contact-name" className="form-label">Name</label>
            <input id="contact-name" className="input" type="text" required />

            <label htmlFor="topic" className="form-label">Enquiry type</label>
            <select id="topic" className="input" required defaultValue="">
              <option value="" disabled>Select one</option>
              <option>Helpline support</option>
              <option>Screening and counselling</option>
              <option>Membership support</option>
              <option>Donations and partnerships</option>
              <option>Media enquiry</option>
            </select>

            <label htmlFor="message" className="form-label">Message</label>
            <textarea id="message" className="input" rows={5} required />
            <button className="btn" type="submit">Submit enquiry</button>
          </form>
        </div>
      </section>
    </>
  )
}

/* ═══════ Portal Page ═══════ */

function PortalPage({ memberName, signIn, signOut }: {
  memberName: string
  signIn: (name: string) => void
  signOut: () => void
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSignIn = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email || !password) return
    const name = email.split('@')[0].replace(/[._-]/g, ' ')
    signIn(name.charAt(0).toUpperCase() + name.slice(1))
    setPassword('')
  }

  if (!memberName) {
    return (
      <>
        <section className="portal-hero">
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="eyebrow">Member Portal</span>
            <h1>Your ADHD support hub</h1>
            <p className="lead">
              Access your programs, saved resources, events, and account settings — all in one place.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="panel login-panel">
              <h2>Sign in</h2>
              <p className="login-subtext">Demo mode — use any email and password to explore the portal.</p>
              <form className="form" onSubmit={onSignIn} style={{ maxWidth: '100%' }}>
                <label htmlFor="portal-email" className="form-label">Email</label>
                <input id="portal-email" className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />

                <label htmlFor="portal-password" className="form-label">Password</label>
                <input id="portal-password" className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Any password for demo" />

                <button className="btn" type="submit" style={{ width: '100%', marginTop: '0.5rem' }}>Sign in to portal</button>
              </form>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="portal-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Member Portal</span>
          <h1>Welcome back, {memberName} 👋</h1>
          <p className="lead">Here's an overview of your account, programs, and resources.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h2>Dashboard</h2>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>Manage your ADHD journey</p>
            </div>
            <button className="btn secondary" onClick={signOut}>Sign out</button>
          </div>

          <div className="dashboard-grid">
            <article className="dashboard-card">
              <div className="dashboard-card-icon" style={{ background: 'rgba(79, 70, 229, 0.1)' }}>📚</div>
              <div className="metric">3</div>
              <h3>My programs</h3>
              <p>1 active enrolment · 2 upcoming sessions · OnTrac Adult Program in progress</p>
            </article>
            <article className="dashboard-card">
              <div className="dashboard-card-icon" style={{ background: 'rgba(6, 182, 212, 0.1)' }}>📅</div>
              <div className="metric">2</div>
              <h3>My events</h3>
              <p>2 registered events · 1 recording available for replay</p>
            </article>
            <article className="dashboard-card">
              <div className="dashboard-card-icon" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>📑</div>
              <div className="metric">5</div>
              <h3>Saved resources</h3>
              <p>3 guides · 2 videos saved to your library for quick access</p>
            </article>
            <article className="dashboard-card">
              <div className="dashboard-card-icon" style={{ background: 'rgba(124, 58, 237, 0.1)' }}>⚙️</div>
              <h3>Account & preferences</h3>
              <p>Update your profile, communication preferences, privacy settings, and billing details</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Member resources</h2>
          <p className="section-subtitle">Exclusive content available with your membership.</p>
          <div className="card-grid trio">
            {resources.filter((r) => r.membersOnly).map((r) => (
              <article key={r.title} className="card">
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className={`tag ${r.type.toLowerCase()}`}>{r.type}</span>
                  <span className="tag members">Members</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Community forum</h2>
          <p className="section-subtitle">Connect with other members in our moderated community space.</p>
          <div className="card-grid trio">
            {[
              { title: 'Introductions', posts: 128, latest: '2 hours ago' },
              { title: 'Tips & strategies', posts: 342, latest: '45 mins ago' },
              { title: 'Parent support', posts: 267, latest: '1 hour ago' },
            ].map((f) => (
              <article key={f.title} className="card">
                <h3>{f.title}</h3>
                <p>{f.posts} posts · Latest activity: {f.latest}</p>
                <a href="#">Browse threads</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ═══════ Footer ═══════ */

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">ADHD Foundation Australia</div>
            <p className="footer-desc">
              Empowering individuals and families through personalised ADHD support, education, and advocacy across Australia.
            </p>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#adhd-info">ADHD Information</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#resources">Resources</a></li>
              <li><a href="#events">Events</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Organisation</h4>
            <ul>
              <li><a href="#contact">About us</a></li>
              <li><a href="#get-involved">Donate</a></li>
              <li><a href="#get-involved">Volunteer</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li><a href="#portal" onClick={(e) => { e.preventDefault(); navigate('portal') }}>Member Portal</a></li>
              <li><a href="#contact">Privacy Policy</a></li>
              <li><a href="#contact">Accessibility</a></li>
              <li><a href="#contact">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ADHD Foundation Australia · ABN 16 619 001 848</span>
          <span>
            <a href="#contact">Privacy</a> · <a href="#contact">Accessibility</a> · <a href="#contact">Disclaimer</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
