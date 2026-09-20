import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useLocation, Route, Switch, Link } from "wouter";

type IconProps = { size?: number; strokeWidth?: number; className?: string };

function ArrowUpRight({ size = 18, strokeWidth = 1.75, className = "" }: IconProps) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>;
}
function ArrowDown({ size = 14, className = "" }: IconProps) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>;
}
function MenuIcon({ size = 22 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16" /><path d="M4 18h16" /><path d="M4 6h16" /></svg>;
}
function CloseIcon({ size = 22 }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 6 12 12" /><path d="M18 6 6 18" /></svg>;
}
function TargetIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;
}
function CompassIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /><circle cx="12" cy="12" r="10" /></svg>;
}
function HandshakeIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></svg>;
}
function PinIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>;
}
function PhoneIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></svg>;
}
function MailIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" /></svg>;
}
function QuoteIcon() {
  return <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /></svg>;
}

const navLinks = [["Services", "#services"], ["Process", "#process"], ["Products", "/products"], ["Team", "#team"], ["Contact", "#contact"]];
const clients = [
  ["KCA", "Kalyan Cricket Academy"], ["ADW", "Asian Digital World"], ["UC", "Uday Constructions"], ["ML", "Modella Living"],
  ["SC", "Safar Carry"], ["RS", "Riyan Solars"], ["JF", "Joushna Foods"], ["CL", "Collegieum"], ["GX", "GlobXplore"], ["MV", "MCQ Vitals"], ["CV", "Carryvala"],
];
const services = [
  ["01", "Website Development", "Development", "Production-grade sites and web apps engineered for speed, SEO and long-term maintainability.", ["React & Next.js builds", "Headless commerce", "CMS integration", "Core Web Vitals tuning"]],
  ["02", "Mobile Applications", "Development", "Native-feel iOS and Android apps that ship fast without sacrificing polish or performance.", ["React Native", "Flutter", "Native Swift / Kotlin", "App Store & Play Store release"]],
  ["03", "Backend & APIs", "Engineering", "Robust, secure services that scale from your first hundred to your first million users.", ["Node.js & Python", "REST & GraphQL", "Postgres / Mongo schemas", "AWS & GCP deploys"]],
  ["04", "Product & Interface Design", "Design", "Interfaces that convert. Research-driven UX paired with a considered, brand-forward visual system.", ["User research", "Wireframing", "Prototyping", "Design systems"]],
  ["05", "Automation & AI", "Automation", "Cut manual work with intelligent workflows, integrations and applied ML tuned to your stack.", ["Workflow automation", "System integrations", "LLM & ML features", "DevOps"]],
  ["06", "Growth & Marketing", "Growth", "Measurable growth systems — not vanity metrics. SEO, paid, content and analytics that compound.", ["SEO & SEM", "Paid social", "Content strategy", "Analytics dashboards"]],
  ["07", "Custom Software", "Consulting", "Bespoke tools, internal platforms and SaaS products built around how your team actually works.", ["SaaS development", "Legacy modernisation", "Technical consulting", "Ongoing support"]],
] as const;
const processSteps = [
  ["01", "Discovery", "Deep dive into your business, users and constraints. We surface the real problem before proposing a shape."],
  ["02", "Strategy", "Scope, tech choices, milestones and a delivery plan mapped against measurable outcomes."],
  ["03", "Design", "Interfaces prototyped in weeks — tested with your team and, where useful, real users."],
  ["04", "Build", "Two-week sprints, weekly demos, reviewable code. Nothing you cannot see or steer."],
  ["05", "Launch", "Release, monitor, iterate. We stay on for the first weeks so nothing hits your customers cold."],
];
const differentiators = [
  ["01", "Insight over instinct", "We analyse, decide, and defend the call. No cargo-culted best practices, no guesswork disguised as taste."],
  ["02", "Code as craft", "Readable, tested, boring where it should be. The engineer who inherits our code should thank us."],
  ["03", "Radical transparency", "Shared repos, shared boards, shared burn-down. You see the sausage being made — and can shape it."],
  ["04", "Business-first mindset", "We ship software that moves your numbers, not portfolio pieces. ROI is a design constraint."],
];
const industries = ["Startups", "Education", "Real Estate", "Healthcare", "E-commerce", "Manufacturing", "Corporates", "Travel", "Finance", "Non-Profits"];
const team = [
  ["NA", "Founder, CEO & CTO", "Nimmagadda Abhishek", "Leads engineering and product direction. Five years across web, mobile and cloud."],
  ["PS", "Chief Marketing Officer", "Pinipi Siddhu", "Runs brand, growth and client strategy. Obsessed with clear positioning."],
  ["BB", "Chief Operating Officer", "Bhimanadula Bhargav", "Owns delivery, client relations and the operational spine of every engagement."],
];
const formServices = services.map((service) => service[1]);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <header className={`header ${scrolled ? "scrolled" : ""}`} data-testid="header-site">
    <div className="container">
      <div className="header-inner">
        <a className="brand" href="#top" onClick={closeMenu} data-testid="link-brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name serif">Sozo <em>Innovations</em></span>
        </a>
        <nav className="nav" aria-label="Primary navigation">
          {navLinks.map(([label, href]) => <a key={label} className="link-under" href={href} data-testid={`link-nav-${label.toLowerCase()}`}>{label}</a>)}
        </nav>
        <a className="btn-primary header-cta" href="#contact" data-testid="link-header-cta">Start a project <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)} data-testid="button-mobile-menu">
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        {navLinks.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} data-testid={`link-mobile-${label.toLowerCase()}`}>{label}</a>)}
        <a href="#contact" className="btn-primary" onClick={closeMenu} data-testid="link-mobile-cta">Start a project <ArrowUpRight size={16} /></a>
      </nav>}
    </div>
  </header>;
}

function Hero() {
  const stats = [["15+", "Products shipped"], ["9", "Industries served"], ["3 yrs", "Building software"], ["100%", "Client retention this year"]];
  return <section id="top" className="hero" data-testid="section-hero">
    <div className="container">
      <div className="hero-kicker eyebrow">A digital product studio — Hyderabad</div>
      <h1>We build the <em>software</em><br className="desktop-only" /> that carries ambitious<br className="desktop-only" /> companies forward.</h1>
      <div className="hero-intro">
        <div className="hero-copy"><p>Sozo is a small senior team of engineers and designers. We ship web, mobile and backend products for founders and operators who care about the details.</p></div>
        <div className="hero-actions"><a className="btn-primary" href="#contact" data-testid="link-hero-cta">Start a project <ArrowUpRight /></a><a className="btn-ghost" href="#services" data-testid="link-hero-services">Our services</a></div>
      </div>
      <div className="stats">{stats.map(([value, label]) => <div className="stat" key={label} data-testid={`stat-${label.toLowerCase().replaceAll(" ", "-")}`}><div className="stat-value serif">{value}</div><div className="stat-label">{label}</div></div>)}</div>
      <div className="scroll-cue"><ArrowDown className="bounce" />Selected work below</div>
    </div>
  </section>;
}

function ClientMarquee() {
  const repeated = [...clients, ...clients];
  return <section id="work" className="client-strip" data-testid="section-work">
    <div className="container strip-heading"><div className="eyebrow">Trusted by teams across nine industries</div><a className="link-under" href="#services" data-testid="link-work-services">See how we work →</a></div>
    <div className="marquee-clip" aria-label="Clients">
      <div className="marquee-track">{repeated.map(([short, name], index) => <div className="client" key={`${name}-${index}`}><div className="client-mark">{short}</div><div className="client-name serif">{name}</div><span className="client-separator" /></div>)}</div>
    </div>
  </section>;
}

function Services() {
  return <section id="services" className="section services" data-testid="section-services"><div className="container">
    <div className="section-heading"><div className="section-heading-main"><div className="section-kicker eyebrow">— What we do</div><h2 className="serif">Seven disciplines,<br /><em>one senior team.</em></h2></div><div className="section-heading-aside"><p>We keep the studio deliberately small so the people who scope your work are the people who ship it. No handoffs, no juniors learning on your budget.</p></div></div>
    <div className="service-list">{services.map(([number, title, tag, blurb, points]) => <a href="#contact" className="service-row" key={number} data-testid={`link-service-${number}`}>
      <div className="service-grid"><div className="service-number">{number}</div><div><h3 className="service-title serif">{title}</h3><div className="service-tag">{tag}</div></div><div className="service-detail"><p>{blurb}</p><div className="service-points">{points.map((point) => <span key={point}>— {point}</span>)}</div></div><div className="service-arrow"><ArrowUpRight size={40} strokeWidth={1} /></div><div className="mobile-blurb">{blurb}</div></div>
    </a>)}</div>
  </div></section>;
}

function Process() {
  return <section id="process" className="section process" data-testid="section-process"><div className="container">
    <div className="section-heading"><div className="section-heading-main"><div className="section-kicker eyebrow">— Our process</div><h2 className="serif">Clarity, precision, <em>momentum.</em></h2></div><div className="section-heading-aside"><p>A five-stage engagement designed to remove ambiguity and get working software into your users' hands quickly.</p></div></div>
    <div className="process-grid">{processSteps.map(([number, title, body]) => <div className="process-card" key={number}><div className="process-card-top"><span className="process-card-number serif">{number}</span><span className="process-rule" /></div><h3 className="serif">{title}</h3><p>{body}</p></div>)}</div>
  </div><div className="process-watermark serif" aria-hidden="true">Sozo</div></section>;
}

function WhyUs() {
  return <section className="section why" data-testid="section-why"><div className="container">
    <div className="why-grid"><div className="why-heading"><div className="section-kicker eyebrow">— Why teams pick us</div><h2 className="serif">Not another<br />agency <em>deck.</em></h2></div><div className="why-copy"><p>We measure ourselves on the outcomes you actually care about — revenue, activation, retention. The rest is portfolio filler.</p></div></div>
    <div className="differentiators">{differentiators.map(([number, title, body]) => <article className="diff-card" key={number}><div className="diff-title"><span className="diff-number serif">({number})</span><h3 className="serif">{title}</h3></div><p>{body}</p></article>)}</div>
  </div></section>;
}

function Team() {
  const principles = [
    { id: "mission", icon: <TargetIcon />, title: "Mission", body: "Deliver software that outperforms expectations — on time, on budget, and built to survive its second year." },
    { id: "vision", icon: <CompassIcon />, title: "Vision", body: "To be the studio that founders in South Asia call first when they finally want the rebuild done right." },
    { id: "values", icon: <HandshakeIcon />, title: "Values", body: "Integrity, craftsmanship, and long relationships. We would rather lose a pitch than mislead a client." },
  ];
  return <section id="team" className="section team" data-testid="section-team"><div className="container">
    <div className="about-top"><div className="about-title"><div className="section-kicker eyebrow">— Who we are</div><h2 className="serif">A studio built by<br /><em>operators,</em> not<br />account managers.</h2></div><div className="about-copy"><p>Sozo Innovations was founded by engineers who had shipped enterprise products and grown tired of watching agencies burn client budgets on process theatre. We started the studio to prove software can be built calmly, transparently and well.</p><p>Today we work with founders launching first products and with established businesses modernising the software their teams actually rely on. Same standard for both.</p></div></div>
    <div className="principles">{principles.map((principle) => <article className="principle" key={principle.id} data-testid={`card-principle-${principle.id}`}><div className="principle-icon">{principle.icon}</div><h3 className="serif">{principle.title}</h3><p>{principle.body}</p></article>)}</div>
    <div className="people-heading"><h3 className="serif">The people</h3><div className="eyebrow">03 / partners</div></div>
    <div className="people">{team.map(([initials, role, name, bio]) => <article className="person" key={name} data-testid={`card-person-${initials}`}><div className="person-visual"><span className="person-initials serif">{initials}</span><span className="person-role">{role}</span></div><h4 className="serif">{name}</h4><p>{bio}</p></article>)}</div>
  </div></section>;
}

function Industries() {
  const repeatedIndustries = [...industries, ...industries];
  return (
    <section className="section industries" data-testid="section-industries">
      <div className="container">
        <div className="industries-heading">
          <h2 className="serif">Industries we know <em>well enough to argue with you about.</em></h2>
          <div className="eyebrow">10 / sectors</div>
        </div>
      </div>
      <div className="marquee-clip" aria-label="Industries" style={{ paddingBottom: '64px' }}>
        <div className="marquee-track">
          {repeatedIndustries.map((industry, index) => (
            <div className="client" key={`${industry}-${index}`}>
              <div className="client-name serif" style={{ fontSize: '38px' }}>{industry}</div>
              <span className="client-separator" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonialsData = [
  {
    quote: "We had the greate CRM tool for our business to maintain leads followups and automations built by the Sozo Innovatios with greate UI, UX and with grate reliability.",
    initials: "Na",
    name: "Nagaragu Nagula",
    role: "Head of Globxplore Overseas Consultancy"
  },
  {
    quote: "The speed at which they moved from wireframes to production-ready code was incredible. They didn't just build it, they improved the core concept.",
    initials: "SK",
    name: "Dr Sathya Kiran",
  },
  {
    quote: "Finding an engineering partner who actually understands business metrics is rare. Sozo delivered on both the technical and strategic fronts.",
    initials: "SA",
    name: "Sathish Chandra",
    role: "CEO, Asian Digital World"
  },
  {
    quote: "From discussions to Development they were very quick to understand our goals and deliver a solution that exceeded our expectations.",
    initials: "DV",
    name: "Devika",
    role: "Founder, Modella Living"
  },
  {
    quote: "Sozo Innovations understand the need perfectly and have put together a successful social media and Ads campaign that has exceeded my expectation and met the brief perfectly.",
    initials: "AY",
    name: "Ajay",
    role: "Owner, Carryvala"
  }
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % testimonialsData.length);
  const prev = () => setIndex((i) => (i - 1 + testimonialsData.length) % testimonialsData.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonialsData[index];

  return <section className="section testimonial" data-testid="section-testimonial"><div className="container"><div className="testimonial-grid"><div className="testimonial-meta"><div className="section-kicker eyebrow">— Client voice</div><h2 className="serif">What people say when the invoices are paid.</h2><div className="testimonial-controls"><button className="testimonial-control" type="button" aria-label="Previous testimonial" onClick={prev} data-testid="button-previous-testimonial"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5" /><path d="m12 5-7 7 7 7" /></svg></button><button className="testimonial-control" type="button" aria-label="Next testimonial" onClick={next} data-testid="button-next-testimonial"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></button><div className="testimonial-count">{String(index + 1).padStart(2, '0')} <span> / </span> {String(testimonialsData.length).padStart(2, '0')}</div></div></div><div className="testimonial-quote"><div className="quote-mark"><QuoteIcon /></div><AnimatePresence mode="wait"><motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}><blockquote className="quote-text serif">“{current.quote}”</blockquote><div className="quote-person"><div className="quote-avatar">{current.initials}</div><div><div className="quote-name serif">{current.name}</div><div className="quote-role">{current.role}</div></div></div></motion.div></AnimatePresence></div></div></div></section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "";
    const service = formData.get("service") || "";
    const message = formData.get("message") || "";

    const text = `New Project Enquiry:
Name: ${name}
Email: ${email}
Phone: ${phone}
Interested in: ${service}
Brief: ${message}`;

    const whatsappUrl = `https://wa.me/917601062623?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
    setSent(true);
  };
  return <section id="contact" className="section contact" data-testid="section-contact"><div className="container"><div className="contact-grid"><div className="contact-copy"><div className="section-kicker eyebrow">— Start a project</div><h2 className="serif">Tell us what<br />you're building.</h2><p>A short note is enough. We reply within one business day with an honest read on whether we’re the right team — and, if we’re not, who is.</p><div className="contact-details"><div className="contact-detail"><PinIcon /><div><div className="contact-label">Studio</div><div className="contact-value">Hyderabad, Telangana, India</div></div></div><div className="contact-detail"><PhoneIcon /><div><div className="contact-label">Call</div><a className="contact-value link-under" href="tel:+917601062623" data-testid="link-contact-phone">+91 7601062623</a></div></div><div className="contact-detail"><MailIcon /><div><div className="contact-label">Write</div><a className="contact-value link-under" href="mailto:sozoinnovations.connect@gmail.com" data-testid="link-contact-email">sozoinnovations.connect@gmail.com</a></div></div></div></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={handleSubmit} data-testid="form-contact"><div className="form-grid"><div className="form-field"><label htmlFor="name">Name</label><input className="field" id="name" name="name" placeholder="Your full name" required data-testid="input-name" /></div><div className="form-field"><label htmlFor="email">Email</label><input className="field" id="email" name="email" type="email" placeholder="you@company.com" required data-testid="input-email" /></div><div className="form-field"><label htmlFor="phone">Phone (optional)</label><input className="field" id="phone" name="phone" placeholder="+91 …" data-testid="input-phone" /></div><div className="form-field"><label htmlFor="service">Interested in</label><select className="field" id="service" name="service" defaultValue="" data-testid="select-service"><option value="">Select a service</option>{formServices.map((service) => <option key={service} value={service}>{service}</option>)}</select></div><div className="form-field full"><label htmlFor="brief">Project brief</label><textarea className="field" id="brief" name="message" rows={4} placeholder="A paragraph on what you're trying to build…" required data-testid="textarea-brief" /></div></div><button type="submit" className="btn-primary" data-testid="button-submit-contact">Send message <ArrowUpRight /></button>{sent && <p className="form-success" role="status" data-testid="status-contact-success">Thanks — we’ll be in touch.</p>}<p className="form-note">By submitting you agree to be contacted about your enquiry. We never share your details.</p></form></div></div></div></section>;
}

function Footer() {
  return <footer className="footer" data-testid="footer-site"><div className="container footer-inner"><div className="footer-lead"><div className="footer-logo serif">Sozo<span>.</span></div><div className="footer-sub"><p className="serif"><em>Streamlined solutions for ambitious brands.</em></p><a href="/#contact" className="btn-primary" data-testid="link-footer-cta">Get in touch <ArrowUpRight /></a></div></div><div className="footer-columns"><div><div className="footer-label">Studio</div><div className="footer-links"><div>Hyderabad, Telangana, India</div><a className="link-under" href="mailto:sozoinnovations.connect@gmail.com">sozoinnovations.connect@gmail.com</a><a className="link-under" href="tel:+917601062623">+91 7601062623</a></div></div><div><div className="footer-label">Navigate</div><div className="footer-links">{navLinks.filter(([label]) => label !== "Work").map(([label, href]) => <a className="link-under" href={href} key={label} data-testid={`link-footer-${label.toLowerCase()}`}>{label}</a>)}</div></div><div><div className="footer-label">Services</div><div className="footer-links"><div>Web development</div><div>Mobile applications</div><div>Backend &amp; APIs</div><div>Product design</div></div></div><div><div className="footer-label">Social</div><div className="footer-links"><a className="link-under" href="#" data-testid="link-social-linkedin">LinkedIn</a><a className="link-under" href="#" data-testid="link-social-twitter">Twitter / X</a><a className="link-under" href="#" data-testid="link-social-instagram">Instagram</a><a className="link-under" href="#" data-testid="link-social-github">GitHub</a></div></div></div><div className="footer-bottom"><div>© 2026 Sozo Innovations. All rights reserved.</div><div className="footer-bottom-links"><Link className="link-under" href="/privacy" data-testid="link-privacy">Privacy</Link><Link className="link-under" href="/terms" data-testid="link-terms">Terms</Link><span>Crafted in Hyderabad</span></div></div></div></footer>;
}

function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="app grain">
      <header className="header scrolled" data-testid="header-site">
        <div className="container">
          <div className="header-inner">
            <Link className="brand" href="/" data-testid="link-brand">
              <span className="brand-dot" aria-hidden="true" />
              <span className="brand-name serif">Sozo <em>Innovations</em></span>
            </Link>
            <Link className="btn-primary header-cta" href="/#contact">Start a project <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </header>
      <main style={{ paddingTop: '120px' }}>
        <section className="section" style={{ paddingBottom: '96px' }}>
          <div className="container" style={{ maxWidth: '860px' }}>
            <div className="section-kicker eyebrow" style={{ marginBottom: '24px' }}>— Legal</div>
            <h1 className="serif" style={{ fontSize: '72px', fontWeight: 400, letterSpacing: '-.02em', lineHeight: 1.02, margin: '0 0 48px' }}>Privacy <em>Policy</em></h1>
            <p style={{ color: 'var(--ink-mute)', fontSize: '14px', marginBottom: '64px' }}>Last updated: September 2026</p>

            <div className="legal-body">
              <section className="legal-section">
                <h2>1. Who We Are</h2>
                <p>Sozo Innovations is a digital product studio based in Hyderabad, Telangana, India. We build web applications, mobile apps, backend services, and custom software for founders and businesses. This Privacy Policy explains how we collect, use, and protect the personal information you share with us through our website at <strong>sozoinnovations.in</strong>.</p>
              </section>

              <section className="legal-section">
                <h2>2. Information We Collect</h2>
                <p>We collect information in the following ways:</p>
                <h3>Information you provide directly</h3>
                <ul>
                  <li><strong>Contact form submissions</strong> — your name, email address, phone number, service interest, and project brief when you reach out to us.</li>
                  <li><strong>Email correspondence</strong> — any messages you send to our studio email.</li>
                  <li><strong>WhatsApp enquiries</strong> — messages submitted via our contact form that are forwarded to WhatsApp.</li>
                </ul>
                <h3>Information collected automatically</h3>
                <ul>
                  <li><strong>Usage data</strong> — pages visited, time spent, referral source, and browser/device type (via analytics tools).</li>
                  <li><strong>IP address</strong> — for security and geographic analytics.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>3. How We Use Your Information</h2>
                <p>We use your information solely to:</p>
                <ul>
                  <li>Respond to your project enquiries and provide quotes.</li>
                  <li>Communicate about ongoing engagements and deliverables.</li>
                  <li>Improve our website and services based on usage patterns.</li>
                  <li>Send occasional updates about Sozo Innovations (only if you opt in).</li>
                </ul>
                <p>We do <strong>not</strong> sell, rent, or share your personal data with third parties for marketing purposes.</p>
              </section>

              <section className="legal-section">
                <h2>4. Data Storage and Security</h2>
                <p>Your data is stored securely using industry-standard encryption. Contact form submissions are transmitted to our team via WhatsApp Business API and our studio email. We retain client communication data for the duration of the engagement plus a reasonable period thereafter for legal and accounting purposes.</p>
                <p>We take reasonable technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure.</p>
              </section>

              <section className="legal-section">
                <h2>5. Third-Party Services</h2>
                <p>Our website may use the following third-party services which have their own privacy policies:</p>
                <ul>
                  <li><strong>Google Fonts</strong> — for typography rendering.</li>
                  <li><strong>WhatsApp Business</strong> — for routing contact form submissions.</li>
                  <li><strong>Vercel / hosting providers</strong> — for website delivery and analytics.</li>
                </ul>
                <p>We are not responsible for the privacy practices of these third parties.</p>
              </section>

              <section className="legal-section">
                <h2>6. Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                  <li>Request access to the personal data we hold about you.</li>
                  <li>Request correction of inaccurate data.</li>
                  <li>Request deletion of your data (subject to legal obligations).</li>
                  <li>Withdraw consent at any time for marketing communications.</li>
                </ul>
                <p>To exercise these rights, email us at <a href="mailto:sozoinnovations.connect@gmail.com" className="link-under">sozoinnovations.connect@gmail.com</a>.</p>
              </section>

              <section className="legal-section">
                <h2>7. Cookies</h2>
                <p>Our website uses minimal cookies — primarily for analytics and to remember your session preferences. You may disable cookies in your browser settings, though this may affect some functionality.</p>
              </section>

              <section className="legal-section">
                <h2>8. Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page reflects the most recent revision. Continued use of our website after changes constitutes acceptance of the revised policy.</p>
              </section>

              <section className="legal-section">
                <h2>9. Contact Us</h2>
                <p>For any questions about this Privacy Policy, please reach out:</p>
                <ul>
                  <li>Email: <a href="mailto:sozoinnovations.connect@gmail.com" className="link-under">sozoinnovations.connect@gmail.com</a></li>
                  <li>Phone: <a href="tel:+917601062623" className="link-under">+91 7601062623</a></li>
                  <li>Address: Hyderabad, Telangana, India</li>
                </ul>
              </section>
            </div>

            <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--line)', display: 'flex', gap: '24px' }}>
              <Link href="/terms" className="btn-ghost">Read Terms of Service</Link>
              <Link href="/" className="btn-primary">Back to Home <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function TermsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="app grain">
      <header className="header scrolled" data-testid="header-site">
        <div className="container">
          <div className="header-inner">
            <Link className="brand" href="/" data-testid="link-brand">
              <span className="brand-dot" aria-hidden="true" />
              <span className="brand-name serif">Sozo <em>Innovations</em></span>
            </Link>
            <Link className="btn-primary header-cta" href="/#contact">Start a project <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </header>
      <main style={{ paddingTop: '120px' }}>
        <section className="section" style={{ paddingBottom: '96px' }}>
          <div className="container" style={{ maxWidth: '860px' }}>
            <div className="section-kicker eyebrow" style={{ marginBottom: '24px' }}>— Legal</div>
            <h1 className="serif" style={{ fontSize: '72px', fontWeight: 400, letterSpacing: '-.02em', lineHeight: 1.02, margin: '0 0 48px' }}>Terms of <em>Service</em></h1>
            <p style={{ color: 'var(--ink-mute)', fontSize: '14px', marginBottom: '64px' }}>Last updated: September 2026</p>

            <div className="legal-body">
              <section className="legal-section">
                <h2>1. Acceptance of Terms</h2>
                <p>By accessing or using the website at <strong>sozoinnovations.in</strong> or engaging Sozo Innovations for any services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services.</p>
              </section>

              <section className="legal-section">
                <h2>2. Services</h2>
                <p>Sozo Innovations provides software development services including, but not limited to:</p>
                <ul>
                  <li>Website and web application development</li>
                  <li>Mobile application development (iOS and Android)</li>
                  <li>Backend engineering and API development</li>
                  <li>Product and interface design</li>
                  <li>Automation, AI, and workflow integration</li>
                  <li>Growth, marketing, and SEO strategy</li>
                  <li>Custom software and SaaS development</li>
                </ul>
                <p>The scope, timeline, deliverables, and pricing for each engagement are defined in a separate Statement of Work (SOW) or project agreement signed by both parties.</p>
              </section>

              <section className="legal-section">
                <h2>3. Payment Terms</h2>
                <p>Payment terms are specified in the individual project agreement. Standard terms include:</p>
                <ul>
                  <li>A deposit (typically 40–50% of the project value) is required before work commences.</li>
                  <li>Remaining payments are milestone-based or monthly, as agreed in the SOW.</li>
                  <li>Invoices are due within 7 days of issue unless otherwise agreed.</li>
                  <li>Late payments may attract interest at 2% per month.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>4. Intellectual Property</h2>
                <p>Upon receipt of full payment, Sozo Innovations transfers ownership of all custom-built deliverables to the client. This includes source code, design assets, and documentation created specifically for the engagement.</p>
                <p>We retain the right to:</p>
                <ul>
                  <li>Reference the project in our portfolio (unless the client requests confidentiality).</li>
                  <li>Retain ownership of reusable internal frameworks, libraries, and tools developed prior to the engagement.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>5. Confidentiality</h2>
                <p>Both parties agree to keep confidential any proprietary information shared during the engagement. This obligation survives the termination of the project. We will not disclose your business information, technical architecture, or commercial terms to any third party without your consent.</p>
              </section>

              <section className="legal-section">
                <h2>6. Revisions and Change Requests</h2>
                <p>Each project includes a defined number of revision rounds as specified in the SOW. Requests that fall outside the agreed scope will be quoted separately and require written approval before work begins.</p>
              </section>

              <section className="legal-section">
                <h2>7. Limitation of Liability</h2>
                <p>Sozo Innovations shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability in any engagement shall not exceed the total fees paid for that specific project.</p>
                <p>We are not responsible for third-party services, APIs, or platforms used in the course of delivery (e.g., cloud providers, payment gateways, analytics tools).</p>
              </section>

              <section className="legal-section">
                <h2>8. Termination</h2>
                <p>Either party may terminate the engagement with 14 days written notice. Upon termination:</p>
                <ul>
                  <li>All work completed to date will be delivered to the client.</li>
                  <li>Payment is due for all work completed up to the termination date.</li>
                  <li>Deposits are non-refundable unless Sozo Innovations is at fault for termination.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>9. Governing Law</h2>
                <p>These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.</p>
              </section>

              <section className="legal-section">
                <h2>10. Changes to Terms</h2>
                <p>We reserve the right to update these Terms at any time. The "Last updated" date indicates the most recent revision. Continued use of our services after changes constitutes acceptance.</p>
              </section>

              <section className="legal-section">
                <h2>11. Contact</h2>
                <p>Questions about these Terms? Reach us at:</p>
                <ul>
                  <li>Email: <a href="mailto:sozoinnovations.connect@gmail.com" className="link-under">sozoinnovations.connect@gmail.com</a></li>
                  <li>Phone: <a href="tel:+917601062623" className="link-under">+91 7601062623</a></li>
                  <li>Address: Hyderabad, Telangana, India</li>
                </ul>
              </section>
            </div>

            <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--line)', display: 'flex', gap: '24px' }}>
              <Link href="/privacy" className="btn-ghost">Read Privacy Policy</Link>
              <Link href="/" className="btn-primary">Back to Home <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ProductsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [licenseSent, setLicenseSent] = useState(false);

  const products = [
    {
      id: "crm",
      number: "01",
      tag: "SaaS · CRM",
      title: "Sozo CRM",
      tagline: "Lead management built for the way your team actually works.",
      description: "A full-featured CRM built for service businesses and sales-led teams. Manage leads across pipeline stages, automate follow-up sequences, and see your entire contact history in one place. Built with React and a Node.js backend — white-labelled and fully customisable for your brand.",
      features: ["Visual sales pipeline", "Lead scoring & segmentation", "WhatsApp & email automation", "Analytics & conversion reports", "Role-based access control", "Mobile-friendly"],
      image: "/CRM.png",
      status: "Live"
    },
    {
      id: "Collegieum",
      number: "02",
      tag: "Mobile · App",
      title: "Collegieum App",
      tagline: "A  Networking Mobile App.",
      description: "A platform that connects college alumni and current students to share knowledge, mentorship, and career guidance. It enables alumni to provide industry insights, recommend courses, and share job or internship opportunities. Students can interact with experienced professionals, ask questions, and learn from real-world experiences while building a strong academic and professional community.",
      features: ["iOS & Android builds", "Events & Hiring Posts", "Chat", "Alumni Feed", "Admin panel included", "Freelancer & Startup Sections"],
      image: "/WhatsApp Image 2026-09-14 at 7.53.38 PM.jpeg",
      status: "Live"
    },
    {
      id: "Hexapod",
      number: "03",
      tag: "Robo Companion",
      title: "Hexapod",
      tagline: "An intelligent six-legged robotic system.",
      description: "An intelligent six-legged robotic system (Hexapod) designed for advanced mobility and human–robot interaction. It integrates voice recognition, face detection, and a voice assistant to enable natural communication and navigation. Powered by AI techniques such as ASR, NLP, and NLG, the robot can understand commands and respond intelligently. The system is suitable for applications like search and rescue, industrial monitoring, and smart assistance.",
      features: ["Six-legged robotic system", "Face detection", "Voice assistant", "Advanced mobility", "Human-robot interaction", "Search and rescue applications", "Industrial monitoring applications", "Smart assistance applications"],
      image: "/1753668722330.jpg",
      status: "Live"
    },
    {
      id: "Carryvala",
      number: "04",
      tag: "SaaS · Food Delivery",
      title: "Carryvala",
      tagline: "A smart lunchbox delivery platform that connects home chefs and food providers with customers looking for healthy, home-style meals.",
      description: "A smart lunchbox delivery platform that connects home chefs and food providers with customers looking for healthy, home-style meals. Carryvala allows users to browse meal options, place orders, and schedule deliveries easily through a digital interface. The system manages orders, deliveries, and customer preferences efficiently. It is designed to simplify daily meal ordering and tiffin delivery for busy professionals and students.",
      features: ["Browse meal options", "Order meal boxes", "Schedule deliveries", "Track orders", "Manage preferences", "Payment integration"],
      image: "/logo.jpg",
      status: "Live"
    },
  ];

  const openWhatsApp = (message: string) => {
    window.open(`https://wa.me/917601062623?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const requestDemo = (productTitle: string) => {
    openWhatsApp(`Hello Sozo Innovations, I would like to request a demo for ${productTitle}. Please share the available times.`);
  };

  const submitLicenseEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "";
    const product = formData.get("product") || "";
    const company = formData.get("company") || "";
    const requirements = formData.get("requirements") || "";

    openWhatsApp(`New Product Licence Enquiry:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\nProduct: ${product}\nRequirements: ${requirements}`);
    setLicenseSent(true);
  };

  return (
    <div className="app grain">
      <header className="header scrolled" data-testid="header-site">
        <div className="container">
          <div className="header-inner">
            <Link className="brand" href="/" data-testid="link-brand">
              <span className="brand-dot" aria-hidden="true" />
              <span className="brand-name serif">Sozo <em>Innovations</em></span>
            </Link>
            <nav className="nav" aria-label="Primary navigation">
              <Link className="link-under" href="/#services">Services</Link>
              <Link className="link-under" href="/#process">Process</Link>
              <Link className="link-under" href="/products" style={{ color: 'var(--ink)' }}>Products</Link>
              <Link className="link-under" href="/#team">Team</Link>
            </nav>
            <Link className="btn-primary header-cta" href="/#contact">Start a project <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: '120px' }}>
        {/* Hero */}
        <section style={{ padding: '96px 0 80px', borderBottom: '1px solid var(--line)' }}>
          <div className="container">
            <div className="section-kicker eyebrow" style={{ marginBottom: '24px' }}>— Built by Sozo</div>
            <h1 className="serif" style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 400, letterSpacing: '-.03em', lineHeight: 0.98, margin: '0 0 40px', maxWidth: '900px' }}>Products we've <em>shipped</em> and sell.</h1>
            <p style={{ maxWidth: '600px', color: 'var(--ink-soft)', fontSize: '19px', lineHeight: 1.6, margin: '0 0 48px' }}>We don't just build for clients — we also run our own SaaS products. These are live, production-grade tools you can license, white-label, or use as a foundation for your own product.</p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#license-enquiry" className="btn-primary">License a product <ArrowUpRight /></a>
              <a href="/#services" className="btn-ghost">Custom development</a>
            </div>
          </div>
        </section>

        {/* Products */}
        {products.map((product, i) => (
          <section key={product.id} className="products-item" style={{ padding: '96px 0', borderBottom: '1px solid var(--line)', background: i % 2 === 1 ? 'rgba(236,230,217,.4)' : 'transparent' }}>
            <div className="container">
              <div className="products-grid">
                <div className="products-info">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                    <span className="eyebrow">{product.number}</span>
                    <span style={{ width: '1px', height: '14px', background: 'var(--line)' }} />
                    <span className="eyebrow">{product.tag}</span>
                    <span className="products-status">{product.status}</span>
                  </div>
                  <h2 className="serif" style={{ fontSize: '56px', fontWeight: 400, letterSpacing: '-.02em', lineHeight: 1.05, margin: '0 0 16px' }}>{product.title}</h2>
                  <p style={{ fontSize: '20px', color: 'var(--accent-ink)', fontFamily: 'var(--serif)', fontStyle: 'italic', margin: '0 0 24px', lineHeight: 1.3 }}>{product.tagline}</p>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '16px', lineHeight: 1.7, margin: '0 0 40px', maxWidth: '520px' }}>{product.description}</p>
                  <div className="products-features">
                    {product.features.map(f => (
                      <div key={f} className="products-feature">
                        <span className="products-feature-dot" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn-primary" onClick={() => requestDemo(product.title)} style={{ marginTop: '40px', display: 'inline-flex', alignSelf: 'flex-start' }} data-testid={`button-demo-${product.id.toLowerCase()}`}>Get a demo <ArrowUpRight /></button>
                </div>
                <div className="products-image-wrap">
                  <img src={product.image} alt={product.title} className="products-image" loading="lazy" />
                </div>
              </div>
            </div>
          </section>
        ))}

        <section id="license-enquiry" className="product-license-section" aria-labelledby="license-enquiry-title">
          <div className="container product-license-grid">
            <div>
              <div className="section-kicker eyebrow">â€” Product licensing</div>
              <h2 id="license-enquiry-title" className="serif">Licence a product<br /><em>your way.</em></h2>
              <p>Tell us which product you are interested in and how you plan to use it. We will follow up with licensing options, pricing, and next steps.</p>
            </div>
            <form className="contact-form product-license-form" onSubmit={submitLicenseEnquiry} data-testid="form-license-enquiry">
              <div className="form-grid">
                <div className="form-field"><label htmlFor="license-name">Name</label><input className="field" id="license-name" name="name" placeholder="Your full name" required /></div>
                <div className="form-field"><label htmlFor="license-email">Email</label><input className="field" id="license-email" name="email" type="email" placeholder="you@company.com" required /></div>
                <div className="form-field"><label htmlFor="license-phone">Phone</label><input className="field" id="license-phone" name="phone" type="tel" placeholder="+91 â€¦" required /></div>
                <div className="form-field"><label htmlFor="license-product">Product</label><select className="field" id="license-product" name="product" defaultValue="" required><option value="" disabled>Select a product</option>{products.map((product) => <option key={product.id} value={product.title}>{product.title}</option>)}</select></div>
                <div className="form-field full"><label htmlFor="license-company">Company or organisation</label><input className="field" id="license-company" name="company" placeholder="Your company name" /></div>
                <div className="form-field full"><label htmlFor="license-requirements">How would you like to use it?</label><textarea className="field" id="license-requirements" name="requirements" rows={4} placeholder="For example: white-label use, team size, or required customisations" required /></div>
              </div>
              <button type="submit" className="btn-primary" data-testid="button-submit-license">Send licence enquiry <ArrowUpRight /></button>
              {licenseSent && <p className="form-success" role="status">Your WhatsApp message is ready to send.</p>}
              <p className="form-note">Submitting opens WhatsApp with your enquiry ready to send.</p>
            </form>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: '120px 0', background: 'var(--ink)', color: 'var(--bg)', textAlign: 'center' }}>
          <div className="container" style={{ maxWidth: '720px' }}>
            <div className="eyebrow" style={{ color: 'rgba(236,230,217,.6)', marginBottom: '24px' }}>— Custom development</div>
            <h2 className="serif" style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 400, letterSpacing: '-.02em', lineHeight: 1.05, margin: '0 0 24px' }}>Need something <em style={{ color: 'var(--accent)' }}>built from scratch?</em></h2>
            <p style={{ color: 'rgba(236,230,217,.75)', fontSize: '18px', lineHeight: 1.6, margin: '0 0 48px' }}>Every product above started as a client brief. If you have a specific idea or need a white-label version of any of these tools, we can scope it out in a single call.</p>
            <a href="/#contact" className="btn-primary" style={{ background: 'var(--bg)', color: 'var(--ink)', fontSize: '16px', padding: '18px 32px' }}>Start a conversation <ArrowUpRight size={20} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function HomePage() {
  return <div className="app grain"><Header /><main><Hero /><ClientMarquee /><Services /><Process /><WhyUs /><Team /><Industries /><Testimonials /><Contact /></main><Footer /></div>;
}

function App() {
  return (
    <Switch>
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/products" component={ProductsPage} />
      <Route component={HomePage} />
    </Switch>
  );
}

export default App;
