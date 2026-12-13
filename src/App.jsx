import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Award, BarChart3, BriefcaseBusiness, CalendarDays,
  CheckCircle2, ChevronRight, ClipboardList, Database, GraduationCap, Globe2,
  Mail, MapPin, Menu, Phone, ShieldCheck, Users, X, Copy, ExternalLink,
  FileText, Laptop, MessageCircle, Building2,Share2
} from 'lucide-react';

const navItems = [
  ['home', 'Home'], ['expertise', 'Expertise'], ['experience', 'Experience'],
  ['education', 'Education'], ['certifications', 'Certifications & Languages'], ['contact', 'Contact']
];

const experiences = [
  {
    role: 'Administrative Assistant', company: 'Industrial Training Institute', date: '12/2025 – Present', place: 'Kaliyakkavilai, Kanyakumari',
    points: [
      'Manage daily office operations, maintain institutional records, handle correspondence, and coordinate meetings and schedules.',
      'Prepare reports, notices, and official documents while ensuring accurate filing, data entry, and communication across faculty, staff, and students.'
    ]
  },
  {
    role: 'HR Coordinator', company: 'SK Enterprises', date: '06/2025 – 11/2025', place: 'West Tambaram, Chennai',
    points: [
      'Scheduled interviews and coordinated communication between candidates and hiring teams.',
      'Assisted with onboarding and orientation for new hires.',
      'Maintained accurate and confidential employee records in HR databases.',
      'Supported HR policy updates, employee engagement, performance reviews, training sessions, and company events.'
    ]
  },
  {
    role: 'HR Intern (Project)', company: 'Tenneco Clean Air India Pvt. Ltd.', date: '04/2025 – 05/2025', place: 'Chennai',
    points: [
      'Studied termination processes, legal compliance documentation, and their impact on organizational performance.',
      'Evaluated structured exit practices for cost optimization, risk reduction, knowledge transfer, and workforce planning.',
      'Recommended improvements to transparency, compliance, and employee relations during the termination process.'
    ]
  },
  {
    role: 'HR Intern', company: 'Hanon Systems', date: '10/2024 – 03/2025', place: 'Chennai',
    points: [
      'Supported recruitment, employee documentation, onboarding coordination, and day-to-day HR operations.',
      'Assisted with candidate sourcing and screening, interview scheduling, and maintaining employee records in line with company policies.',
      'Contributed to attendance tracking, payroll input preparation, and employee engagement activities.'
    ]
  }
];

const expertise = [
  { icon: Users, title: 'Talent Acquisition & HR Operations', text: 'Recruitment and sourcing, candidate screening, interview coordination, onboarding, orientation, and employee engagement.', tags: ['Recruitment', 'Candidate Screening', 'Onboarding'] },
  { icon: ShieldCheck, title: 'HR Administration & Compliance', text: 'Employee documentation, confidential records management, HR policy support, compliance documentation, and office coordination.', tags: ['HR Compliance', 'Records', 'Administration'] },
  { icon: BarChart3, title: 'HRIS & Business Analytics', text: 'HR information systems, data analysis, HR metrics, reporting, and business analytics fundamentals.', tags: ['HRIS', 'Data Analysis', 'HR Metrics'] },
  { icon: ClipboardList, title: 'Employee Relations & Coordination', text: 'Employee communication, attendance tracking, payroll input support, training coordination, and workplace activities.', tags: ['Employee Relations', 'Coordination', 'Engagement'] },
  { icon: Laptop, title: 'Digital & Office Tools', text: 'Working knowledge of office productivity tools, email communication, HRMS platforms, and Power BI.', tags: ['MS Office', 'Outlook', 'Power BI'] },
  { icon: Database, title: 'Documentation & Reporting', text: 'Preparing reports, notices, official documents, maintaining files, and supporting accurate data entry.', tags: ['Documentation', 'Reporting', 'Data Entry'] }
];

const certifications = [
  ['Human Resource Management Certificate Course', 'Great Learning'],
  ['Entrepreneurship (CCE)', 'ISB and CSC Academy'],
  ['Power BI Workshop', 'Jobaaj Learning / TopMentor']
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function App() {
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-22% 0px -48% 0px', threshold: [0.1, 0.25, 0.5, 0.75] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('anmikroshan@outlook.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:anmikroshan@outlook.com';
    }
  };
  const shareProfile = async () => {
  const shareData = {
    title: 'Anmik Roshan R S - Portfolio',
    text: 'Check out my professional portfolio!',
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert('Profile link copied!');
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      alert('Unable to share the profile.');
    }
  }
};
  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo('home'); }}><span className="brand-dot" />Anmik Roshan R S<span className="brand-white"></span></a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={mobileOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map(([id, label]) => <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => goTo(id)}>{label}</button>)}
        </nav>
      </div>
    </header>

    <main>
      <section id="home" className="chapter hero chapter-cover">
        <div className="hero-grid" />
        <div className="hero-content page-width">
          <div className="hero-copy">
            <div className="availability"><span /> Open to HR & Administrative Opportunities</div>
            <p className="name-kicker">I'm ANMIK ROSHAN R S</p>
            <h1>Administrative &<br /><span>HR Professional</span></h1>
            <p className="hero-lead">Organized and proactive professional with experience supporting HR functions, recruitment, onboarding, employee records, and administrative operations.</p>
            <p className="hero-support">Combining <strong>MBA in HR & Business Analytics</strong> with practical experience in HR coordination and office administration.</p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => goTo('contact')}>Let's Connect <ArrowUpRight size={18} /></button>
              <button className="btn btn-secondary" onClick={() => goTo('experience')}>View Experience <ArrowDown size={17} /></button>
            </div>
            <div className="hero-stats">
              <div><strong>2</strong><span>Professional roles</span></div>
              <div><strong>MBA</strong><span>HR & Business Analytics</span></div>
              <div><strong>3</strong><span>Certifications / courses</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Portrait of Anmik Roshan R S">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="profile-orb profile-photo-frame"><img className="profile-photo" src="/anmik-profile.jpeg" alt="Anmik Roshan R S" /></div>
            <div className="float-chip chip-top"><BarChart3 size={16} /> HR Analytics</div>
            <div className="float-chip chip-bottom"><Users size={16} /> HR Operations</div>
          </div>
        </div>
        <div className="scroll-hint"><span /> Scroll to explore</div>
      </section>

      <section id="expertise" className="chapter">
        <div className="page-width section-inner">
          <div className="section-stats"><div><strong>Recruitment</strong><span>Talent acquisition support</span></div><div><strong>HR Operations</strong><span>Records & coordination</span></div><div><strong>Analytics</strong><span>Reporting & metrics</span></div></div>
          <SectionHeading eyebrow="CORE COMPETENCIES" title="HR & Administrative Expertise" description="A blend of people coordination, process support, documentation, and digital tools." />
          <div className="expertise-grid">
            {expertise.map(({ icon: Icon, title, text, tags }) => <article className="expertise-card" key={title}><div className="icon-box"><Icon size={23} /></div><h3>{title}</h3><p>{text}</p><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}
          </div>
        </div>
      </section>

      <section id="experience" className="chapter">
        <div className="page-width section-inner">
          <SectionHeading eyebrow="CAREER JOURNEY" title="Professional Experience" description="Experience across administrative support, HR coordination, and HR internships." />
          <div className="timeline">
            {experiences.map((item, index) => <article className="timeline-item" key={item.role + item.company}><div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div><div className="experience-card"><div className="experience-top"><div><h3>{item.role}</h3><p className="company">{item.company}</p></div><div className="experience-meta"><span><CalendarDays size={15} />{item.date}</span><span><MapPin size={15} />{item.place}</span></div></div><ul>{item.points.map(point => <li key={point}><ChevronRight size={17} />{point}</li>)}</ul></div></article>)}
          </div>
        </div>
      </section>

      <section id="education" className="chapter">
        <div className="page-width section-inner">
          <SectionHeading eyebrow="ACADEMIC BACKGROUND" title="Education" description="Academic qualifications from Anna University." />
          <div className="education-grid">
            <article className="education-card featured"><div className="education-card-top"><span className="icon-box"><GraduationCap size={23} /></span><span className="date-pill">08/2023 – 07/2025</span></div><span className="level-label">POSTGRADUATE</span><h3>MBA in Human Resources Management & Business Analytics</h3><p><Building2 size={16} /> Anna University</p><p className="college-note">MECET, Kanyakumari</p></article>
            <article className="education-card"><div className="education-card-top"><span className="icon-box"><GraduationCap size={23} /></span><span className="date-pill">07/2019 – 07/2023</span></div><span className="level-label">UNDERGRADUATE</span><h3>BE in Mechanical Engineering</h3><p><Building2 size={16} /> Anna University</p><p className="college-note">MECET, Kanyakumari</p></article>
          </div>
        </div>
      </section>

      <section id="certifications" className="chapter">
        <div className="page-width section-inner">
          <SectionHeading eyebrow="CREDENTIALS & COMMUNICATION" title="Certifications & Languages" description="Additional learning and language abilities." />
          <div className="credentials-grid">
            <div className="credential-column"><h3 className="column-title"><Award size={21} /> Certifications</h3>{certifications.map(([name, issuer]) => <article className="credential-card" key={name}><span className="credential-check"><CheckCircle2 size={21} /></span><div><h4>{name}</h4><p>{issuer}</p></div></article>)}</div>
            <div className="credential-column"><h3 className="column-title"><Globe2 size={21} /> Languages</h3><div className="language-card"><div className="language-row"><span>English</span></div><div className="language-row"><span>Tamil</span></div><div className="language-row"><span>Malayalam</span></div><div className="language-row"><span>Hindi</span></div></div><h3 className="column-title software-title"><Laptop size={21} /> Technical and HR Tools</h3><div className="software-tags"><span>MS Office</span><span>Polyhose HRMS</span><span>Power BI</span><span>Outlook</span></div></div>
          </div>
        </div>
      </section>

      <section id="contact" className="chapter contact-chapter">
        <div className="page-width section-inner">
          <SectionHeading eyebrow="GET IN TOUCH" title="Let's Connect" description="Available for Administrative Assistant, HR Coordinator, and HR Operations opportunities." />
          <div className="contact-grid">
            <div className="contact-details">
              <article className="contact-card"><span className="icon-box"><Mail size={22} /></span><div><small>Email Address</small><a href="mailto:anmikroshan@outlook.com">anmikroshan@outlook.com</a></div><button className="copy-btn" onClick={copyEmail} aria-label="Copy email"><Copy size={18} /></button></article>
              <article className="contact-card"><span className="icon-box"><Phone size={22} /></span><div><small>Phone Number</small><a href="tel:+919345759883">+91 9345759883</a></div></article>
              <article className="contact-card"><span className="icon-box"><MapPin size={22} /></span><div><small>Location</small><strong>Kanyakumari, Tamil Nadu, India</strong></div></article>
              <p className="copy-status" aria-live="polite">{copied ? 'Email address copied.' : 'Prefer email? Use the address above to get in touch.'}</p>
            </div>
            <form className="message-card" onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`); const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`); window.location.href = `mailto:anmikroshan@outlook.com?subject=${subject}&body=${body}`; }}>
              <h3>Send a Message</h3><div className="form-row"><label>Your Name<input name="name" placeholder="e.g., Priya Nair" required /></label><label>Email Address<input name="email" type="email" placeholder="e.g., priya@company.com" required /></label></div><label>Message<textarea name="message" rows="5" placeholder="Hello Anmik, I would like to discuss an opportunity..." required /></label><button className="btn btn-primary" type="submit">Send Message <ArrowUpRight size={18} /></button><p className="form-note">This opens your email application with the message pre-filled.</p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer">
  <p>© {new Date().getFullYear()} <strong>Anmik Roshan R S.</strong> All rights reserved.</p>
  <div>
    <a href="mailto:anmikroshan@outlook.com" aria-label="Email">
      <Mail size={18} />
    </a>
    <a href="tel:+919345759883" aria-label="Phone">
      <Phone size={18} />
    </a>
    <button onClick={shareProfile} aria-label="Share My Profile" title="Share My Profile">
      <Share2 size={18} />
    </button>
    <a href="#home" onClick={(e) => { e.preventDefault(); goTo('home'); }} aria-label="Back to top">
      <ArrowUpRight size={18} />
    </a>
  </div>
</footer>
  </>;
}

export default App;
