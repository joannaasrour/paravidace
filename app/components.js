'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CONTACT, SECTOR_ORDER, slugOf, isMulti, coverOf, thumbOf, whereOf, rankOf } from './data';

export function Mark({ width = 5, color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth={width} aria-hidden="true">
      <path d="M80.64 24.29 A40 40 0 1 0 80.64 75.71" />
      <path d="M68.07 29.93 A27 27 0 1 0 68.07 70.07" />
      <path d="M23 50 H63" />
    </svg>
  );
}

/* "PARAVIDA" + the C and E drawn as arcs, like the logo */
export function Wordmark({ className = '' }) {
  return (
    <span className={'wordmark ' + className} aria-label="Paravida CE">
      <span aria-hidden="true">PARAVIDA</span>
      <svg className="ce" viewBox="0 0 176 100" fill="none" stroke="currentColor" strokeWidth="12" aria-hidden="true">
        <path d="M80.4 16.6 A46 46 0 1 0 80.4 83.4" />
        <path d="M168.4 16.6 A46 46 0 1 0 168.4 83.4" />
        <path d="M112 50 H162" />
      </svg>
    </span>
  );
}

const NAV = [
  { href: '/projects', label: 'Projects' },
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export function Photo({ src, alt, label = 'Photo', pos, className = '' }) {
  return (
    <div className={'ph ' + className}>
      {src ? <img src={src} alt={alt} loading="lazy" style={pos ? { objectPosition: pos } : undefined} /> : <span className="empty">{label}</span>}
    </div>
  );
}

export function Header({ overHero = false }) {
  const [solid, setSolid] = useState(!overHero);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!overHero) return;
    const hero = document.getElementById('hero');
    const on = () => setSolid(window.scrollY > (hero?.offsetHeight || 600) - 90);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [overHero]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={(solid || open ? 'solid' : '') + (open ? ' open' : '')}>
      <div className="wrap nav">
        <Link className="logo" href="/" aria-label="Paravida CE home" onClick={close}><Mark /><Wordmark /></Link>
        <ul className="links">
          {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
        </ul>
        <button type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
      {open && (
        <nav className="menu" aria-label="Menu">
          <div className="wrap">
            <ul>
              {NAV.map((n, k) => (
                <li key={n.href}><Link href={n.href} onClick={close}><small>0{k + 1}</small>{n.label}</Link></li>
              ))}
            </ul>
            <div className="menu-foot">
              <a className="btn-solid" href={CONTACT.whatsapp} target="_blank" rel="noopener">WhatsApp us</a>
              <a href={'tel:' + CONTACT.phone.replace(/\s/g, '')}>{CONTACT.phone}</a>
              <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const tel = (n) => 'tel:' + n.replace(/\s/g, '');
  return (
    <footer>
      <div className="wrap">
        <div className="mark">
          <Mark width={4} color="#D9C7A6" />
          <div><Wordmark /><span>Contracting &amp; Engineering</span></div>
        </div>
        <div className="foot-cols">
          <div>
            <p className="fk">Menu</p>
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </div>
          <div>
            <p className="fk">Contact</p>
            <a href={tel(CONTACT.phone)}>{CONTACT.phone}</a>
            {CONTACT.landline && <a href={tel(CONTACT.landline)}>{CONTACT.landline}</a>}
            <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
          </div>
          <div>
            <p className="fk">Office</p>
            <a href={CONTACT.map} target="_blank" rel="noopener">{CONTACT.office}</a>
            <a href="https://www.instagram.com/paravidace/" target="_blank" rel="noopener">Instagram {CONTACT.instagram}</a>
          </div>
        </div>
        <div className="row">
          <span>© {new Date().getFullYear()} Paravida CE</span>
          <span>Architecture · Engineering · Contracting · Consultancy</span>
        </div>
      </div>
      <a className="fab" href={CONTACT.whatsapp} target="_blank" rel="noopener" aria-label="Message us on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>
        <span>WhatsApp</span>
      </a>
    </footer>
  );
}

/* photo card that links to the project's page */
export function ProjectCard({ p, shape = '' }) {
  const multi = isMulti(p);
  const where = whereOf(p);
  return (
    <Link className="card linkcard" href={`/projects/${slugOf(p)}`}>
      <div className="ph-wrap">
        <Photo src={thumbOf(p)} alt={p.name} className={shape} pos={p.thumb ? p.thumbPos : undefined} />
        {multi && <span className="count">{p.locations.length}<small>locations</small></span>}
      </div>
      <div className="cap">
        <h3>{p.name}</h3>
        <span className="loc">{where}</span>
        {p.services?.length > 0 && <span className="svc">{p.services.join('  ·  ')}</span>}
      </div>
    </Link>
  );
}

/* full projects page: filters, search, photo cards, and an index of every project */
export function ProjectsIndex({ projects: PROJECTS }) {
  const sectors = ['All', ...SECTOR_ORDER.filter((s) => PROJECTS.some((p) => p.sector === s))];
  const [sector, setSector] = useState('All');
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PROJECTS.filter((p) =>
      (sector === 'All' || p.sector === sector) &&
      (status === 'All' || p.status === status) &&
      (!term || [p.name, p.location, p.country, ...(p.locations || []).map((l) => l.name)].join(' ').toLowerCase().includes(term))
    );
  }, [sector, status, q, PROJECTS]);
  const withPhoto = list.filter((p) => coverOf(p)).sort((a, b) => rankOf(a) - rankOf(b));
  const branches = PROJECTS.reduce((n, p) => n + (isMulti(p) ? p.locations.length : 1), 0);

  return (
    <>
      <div className="page-top">
        <div className="wrap">
          <p className="kicker">Portfolio</p>
          <h1 className="page-title">Projects</h1>
          <p className="page-lede">Commercial stores, restaurants, supermarkets and much more, built all over Lebanon and abroad. Below is a selection of our work: {PROJECTS.length} brands across {branches} locations, and growing.</p>
        </div>
      </div>

      <div className="wrap">
        <div className="tools">
          <div className="filters" role="group" aria-label="Filter by type">
            {sectors.map((s) => <button key={s} type="button" aria-pressed={s === sector} onClick={() => setSector(s)}>{s}</button>)}
          </div>
          <div className="tools-right">
            <div className="filters" role="group" aria-label="Filter by status">
              {['All', 'Completed', 'Upcoming'].map((s) => <button key={s} type="button" aria-pressed={s === status} onClick={() => setStatus(s)}>{s === 'All' ? 'Any status' : s}</button>)}
            </div>
            <label className="search">
              <span className="sr">Search projects</span>
              <input id="project-search" type="search" placeholder="Search a brand or place" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
          </div>
        </div>

        {withPhoto.length > 0 && (
          <div className="sq-grid">
            {withPhoto.map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
        )}

        <p className="kicker index-title">Full list</p>
        <div className="index">
          <div className="index-head">
            <span>Project</span><span>Location</span><span>Type</span><span>Status</span>
          </div>
          {list.length === 0 && <p className="muted index-empty">No project matches this search.</p>}
          {list.map((p) => (
            <Link key={p.name} href={`/projects/${slugOf(p)}`} className="index-row">
              <span className="i-name">{p.name}</span>
              <span className="i-loc">{whereOf(p)}</span>
              <span className="i-type">{p.sector}</span>
              <span className={'i-status' + (p.status === 'Upcoming' ? ' up' : '')}>{p.status}</span>
              <span className="i-go" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
