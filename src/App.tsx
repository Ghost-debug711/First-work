import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Menu, X } from 'lucide-react';
import { api } from './portfolio/api';
import { categories, type Content, type Service, type Work } from './portfolio/types';
import defaults from './portfolio/content.json';
import './portfolio/site.css';

const Dashboard = lazy(() => import('./portfolio/Dashboard'));
const EditorialArchive = lazy(() => import('./EditorialArchive'));
const menu = [
  ['Home', '/'], ['Work', '/work'], ['Videos', '/videos'], ['About', '/about'],
  ['Services and Pricing', '/services'], ['Contact and Booking', '/contact']
] as const;
const legacyHashes: Record<string, string> = {
  '#home': '/', '#stories': '/work', '#journal': '/journal', '#archive': '/archive',
  '#editions': '/editions', '#book': '/contact', '#experience': '/services'
};
const archiveRoutes = new Set(['/archive', '/journal', '/editions']);
const titles = new Map<string, string>([...menu.map(([title, route]) => [route, title] as const), ['/privacy', 'Privacy'], ['/dashboard', 'Studio dashboard']]);
const initialContent = defaults as Content;

function Header({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="studio-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        document.getElementById('studio-menu-toggle')?.focus();
      }
    }}>
      <div className="studio-shell studio-header-row">
        <a className="studio-brand" href="/" aria-label="C_OBA Studio home">C<span>_</span>OBA<span>.</span></a>
        <button id="studio-menu-toggle" className="studio-menu-toggle" aria-expanded={open} aria-controls="studio-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
        <nav id="studio-nav" aria-label="Primary" className={open ? 'studio-nav is-open' : 'studio-nav'}>
          {menu.map(([label, path]) => <a key={path} href={path} aria-current={route === path ? 'page' : undefined}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Action({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <a className={'studio-action' + (light ? ' studio-action-light' : '')} href={href}>{children}<ArrowRight size={17} aria-hidden="true" /></a>;
}

function Lead({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return <header className="studio-lead studio-shell"><p className="studio-kicker">{label}</p><h1>{title}</h1>{children && <div className="studio-intro">{children}</div>}</header>;
}

function price(service?: Service) {
  return service?.from == null ? 'Starting price on request' : 'From ' + new Intl.NumberFormat('en', { style: 'currency', currency: service.currency, maximumFractionDigits: 2 }).format(service.from);
}

function WorkCard({ item, services }: { item: Work; services: Service[] }) {
  const service = services.find(entry => entry.category === item.category);
  return (
    <article className="studio-card">
      <figure><img src={item.asset} alt={item.alt} loading="lazy" decoding="async" /><figcaption>{item.credit}</figcaption></figure>
      <div className="studio-card-meta"><p className="studio-kicker">{item.category}</p><h3>{item.title}</h3><p>{item.description}</p></div>
      {service && <div className="studio-card-service"><a href={'/services#' + service.id}>{service.title}</a><span>{price(service)}</span></div>}
    </article>
  );
}

function Reviews({ reviews }: { reviews: Content['reviews'] }) {
  if (!reviews.length) return <p className="studio-empty">Client testimonials will appear here once they’re published.</p>;
  return <div className="studio-reviews">{reviews.map(review => (
    <figure key={review.id}><blockquote>“{review.quote}”</blockquote><figcaption>{review.name} <span>·</span> {review.category}</figcaption></figure>
  ))}</div>;
}

function Home({ content }: { content: Content }) {
  const featured = content.work.filter(item => item.featured).slice(0, 3);
  return (
    <>
      <section className="studio-hero">
        <img src="/images/cover.webp" alt="" fetchPriority="high" />
        <div className="studio-hero-shade" />
        <div className="studio-shell studio-hero-body">
          <p className="studio-kicker">Photography &amp; moving image · Lagos</p>
          <h1>Some stories<br />stay<span>.</span></h1>
          <p>Photographs for the moments you want to keep.</p>
          <a className="studio-hero-scroll" href="#the-story">Begin the story <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <p className="studio-hero-credit">Editorial illustration</p>
      </section>

      <section id="the-story" className="studio-story studio-shell">
        <p className="studio-kicker">The approach</p>
        <div><h2>Every photograph begins long before the shutter.</h2><p>Before the frame, there is a conversation. Then the light, the people and the details that make the moment yours. The photograph is what you get to take home.</p><Action href="/about">Meet C_OBA</Action></div>
      </section>

      <section className="studio-band">
        <div className="studio-shell">
          <div className="studio-section-heading"><div><p className="studio-kicker">The portfolio</p><h2>Featured work</h2></div><Action href="/work">Explore the work</Action></div>
          {featured.length ? <div className="studio-grid">{featured.map(item => <WorkCard key={item.id} item={item} services={content.services} />)}</div> : <p className="studio-empty">Featured photography will appear here as it is published.</p>}
        </div>
      </section>
      <section className="studio-testimonials studio-shell"><p className="studio-kicker">Client testimonials</p><h2>In their words</h2><Reviews reviews={content.reviews} /></section>
      <section className="studio-cta"><div className="studio-shell"><h2>Let’s tell your story.</h2><Action href="/contact" light>Contact and booking</Action></div></section>
    </>
  );
}

function WorkPage({ content }: { content: Content }) {
  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? content.work : content.work.filter(item => item.category === category);
  return <><Lead label="Photography" title="The work."><p>Browse portraits, family stories, graduations, celebrations and brand photography.</p></Lead>
    <section className="studio-shell studio-page-section" aria-labelledby="work-categories-title">
      <h2 id="work-categories-title" className="studio-sr">Photography by category</h2>
      <div className="studio-filters" aria-label="Filter by category">{['All', ...categories].map(option =>
        <button type="button" aria-pressed={option === category} key={option} onClick={() => setCategory(option)}>{option}</button>)}</div>
      <p className="studio-sr" role="status">{visible.length} photographs shown.</p>
      {visible.length ? <div className="studio-grid">{visible.map(item => <WorkCard key={item.id} item={item} services={content.services} />)}</div> : <p className="studio-empty">No photographs have been published in this category yet.</p>}
    </section></>;
}

function VideosPage({ content }: { content: Content }) {
  return <><Lead label="Moving image" title="Behind the frame."><p>Short-form stories, behind-the-scenes moments and creator collaborations from C_OBA.</p></Lead>
    <section className="studio-shell studio-page-section" aria-label="Creator videos">
      {content.videos.length ? <div className="studio-grid">{content.videos.map(video => (
        <article className="studio-video" key={video.id}><video controls preload="metadata" src={video.asset} aria-label={video.title} /><h2>{video.title}</h2><p>{video.description}</p></article>
      ))}</div> : <div className="studio-empty"><p>No videos have been published here yet.</p><a href="https://www.tiktok.com/@c_oba" rel="noreferrer">Find C_OBA on TikTok <ArrowRight size={15} aria-hidden="true" /></a></div>}
    </section></>;
}

function AboutPage({ content }: { content: Content }) {
  return <><Lead label="The studio" title="The story behind C_OBA."><p>Photography, moving image and a way of paying attention.</p></Lead>
    <div className="studio-shell studio-about studio-page-section"><figure><img src="/images/cover.webp" alt="Profile in warm window light" /><figcaption>Editorial illustration</figcaption></figure><div><h2>Rooted in Lagos.</h2>{content.about.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}<Action href="/contact">Get in touch</Action></div></div></>;
}

function ServicesPage({ content }: { content: Content }) {
  return <><Lead label="Commission the studio" title="Services and pricing."><p>Explore the sessions, the work that informs them, and what to expect when you enquire.</p></Lead>
    <div className="studio-shell studio-service-list studio-page-section">{content.services.map(service => {
      const sample = content.work.find(item => item.category === service.category);
      const reviews = content.reviews.filter(item => item.category === service.category);
      return <section className="studio-package" id={service.id} key={service.id}>
        {sample && <figure><img loading="lazy" src={sample.asset} alt={sample.alt} /><figcaption>{sample.title} · {sample.credit}</figcaption></figure>}
        <div><p className="studio-kicker">{service.category}</p><h2>{service.title}</h2><p className="studio-price">{price(service)}</p><p>{service.description}</p><p><strong>Included</strong> {service.included}</p>
          <div className="studio-package-reviews"><h3>Client reviews</h3><Reviews reviews={reviews} /></div>
          <Action href={'/contact?service=' + encodeURIComponent(service.id)}>Enquire about this package</Action>
        </div>
      </section>;
    })}</div></>;
}

function ContactPage({ content }: { content: Content }) {
  const [status, setStatus] = useState<{ text: string; error: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [selectedService, setSelectedService] = useState<string>();
  const preselection = new URLSearchParams(location.search).get('service') ?? '';
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const details = Object.fromEntries(new FormData(form));
    setStatus(null);
    setBusy(true);
    try {
      await api('/api/enquiries', { method: 'POST', body: JSON.stringify(details) });
      form.reset();
      setSelectedService('');
      setStatus({ text: 'Your enquiry was saved for the studio. Your preferred date is pending confirmation.', error: false });
    } catch (error) {
      setStatus({ text: (error instanceof Error ? error.message : 'The enquiry could not be saved.') + ' You can also use the studio email link.', error: true });
    } finally { setBusy(false); }
  }
  return <><Lead label="Tell us what you’re planning" title="Contact and booking."><p>Share what you’re planning and when you’d like it to happen. A booking is confirmed after the studio agrees the date and scope with you.</p></Lead>
    <div className="studio-shell studio-contact studio-page-section">
      <aside><h2>Studio enquiries</h2><p>Lagos, Nigeria</p><a href="mailto:studio@coba.com">studio@coba.com</a></aside>
      <form className="studio-form" onSubmit={submit}>
        <div className="studio-fields"><label>Name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div>
        <label>Service<select name="service" value={selectedService ?? (content.services.some(service => service.id === preselection) ? preselection : '')} onChange={event => setSelectedService(event.target.value)} required><option value="" disabled>Choose a service</option>{content.services.map(service => <option value={service.id} key={service.id}>{service.title}</option>)}<option value="other">Something else</option></select></label>
        <div className="studio-fields"><label>Preferred date <span>(optional)</span><input name="date" type="date" /></label><label>Location <span>(optional)</span><input name="location" maxLength={180} /></label></div>
        <label>Tell us about your plans<textarea name="message" rows={5} maxLength={4000} required /></label>
        <label className="studio-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <p className="studio-form-note">The studio uses your details to respond to this enquiry. <a href="/privacy">Privacy information</a></p>
        <button className="studio-button" disabled={busy} type="submit">{busy ? 'Sending enquiry…' : 'Send booking enquiry'} <ArrowRight size={17} aria-hidden="true" /></button>
        <p role={status?.error ? 'alert' : 'status'} className="studio-form-status">{status?.text}</p>
      </form>
    </div></>;
}

function Privacy() {
  return <><Lead label="Studio policy" title="Privacy." /><section className="studio-shell studio-legal studio-page-section">
    <h2>Enquiries</h2><p>The booking form stores the name, email and project information you submit so the studio can respond and arrange your session. Please avoid including sensitive personal information in the message.</p>
    <h2>Studio dashboard</h2><p>The dashboard uses a session cookie to keep the owner signed in. Enquiries are visible only through the private dashboard.</p>
    <h2>External services</h2><p>Portfolio reference photos and fonts may load from their image and font providers. Social links take you to services governed by their own privacy policies.</p>
    <h2>Questions and deletion requests</h2><p>Contact <a href="mailto:studio@coba.com">studio@coba.com</a> to ask about your enquiry or request its deletion.</p>
  </section></>;
}

function Footer() {
  return <footer className="studio-footer"><div className="studio-shell studio-footer-row">
    <div><a className="studio-brand" href="/" aria-label="C_OBA Studio home">C<span>_</span>OBA<span>.</span></a><p>Photography &amp; moving image · Lagos</p></div>
    <nav aria-label="More from the studio"><a href="/journal">Journal</a><a href="/archive">Archive</a><a href="/editions">Editions</a><a href="/privacy">Privacy</a><a href="/dashboard">Studio sign-in</a></nav>
    <small>© {new Date().getFullYear()} C_OBA Studio</small>
  </div></footer>;
}

export default function App() {
  const [content, setContent] = useState(initialContent);
  const route = location.pathname.replace(/\/+$/, '') || '/';
  const [legacyTarget] = useState(() => route === '/' ? legacyHashes[location.hash] : undefined);
  useEffect(() => {
    if (legacyTarget && legacyTarget !== '/') {
      location.replace(legacyTarget);
      return;
    }
    const controller = new AbortController();
    document.title = route === '/' ? 'C_OBA Studio | Photography and moving image' : (titles.get(route) ?? (archiveRoutes.has(route) ? route.slice(1).replace(/^./, c => c.toUpperCase()) : 'Page not found')) + ' | C_OBA Studio';
    api<Content>('/api/content', { signal: controller.signal }).then(setContent).catch(() => {});
    return () => controller.abort();
  }, [route, legacyTarget]);
  let page;
  switch (route) {
    case '/': page = <Home content={content} />; break;
    case '/work': page = <WorkPage content={content} />; break;
    case '/videos': page = <VideosPage content={content} />; break;
    case '/about': page = <AboutPage content={content} />; break;
    case '/services': page = <ServicesPage content={content} />; break;
    case '/contact': page = <ContactPage content={content} />; break;
    case '/privacy': page = <Privacy />; break;
    case '/dashboard': page = <Dashboard onContentChange={setContent} />; break;
    default: page = <><Lead label="404" title="This frame is empty."><p>We couldn’t find the page you were looking for.</p></Lead><div className="studio-shell studio-page-section"><Action href="/">Back to Home</Action></div></>;
  }
  if (archiveRoutes.has(route)) page = <EditorialArchive initialSection={route.slice(1)} />;
  return <div className="studio"><a className="studio-skip" href="#studio-main">Skip to content</a><Header route={route} /><main id="studio-main"><Suspense fallback={<p className="studio-shell studio-page-section" role="status">Loading studio dashboard…</p>}>{page}</Suspense></main><Footer /></div>;
}

