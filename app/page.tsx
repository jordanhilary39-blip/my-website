'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Stethoscope,
  Users,
  X,
} from 'lucide-react'

const campusImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%20%2817%29-kSDEnt1TYj5Ga2hVBrWYAALbWZGeMs.png'
const logoImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%20%2821%29-vSkTPTWJ0gWPh4yoixa4K8L5513hOM.png'

const programs = [
  { title: 'Nursing', icon: Stethoscope, tint: 'blue', text: 'Develop the clinical knowledge, compassion and practical confidence to support patients across diverse care settings.', duration: 'Editable duration', entry: 'Editable entry requirements' },
  { title: 'Midwifery', icon: HeartPulse, tint: 'green', text: 'Prepare for respectful, safe and evidence-informed maternal and newborn care through classroom and practical learning.', duration: 'Editable duration', entry: 'Editable entry requirements' },
  { title: 'Pharmacy', icon: BookOpen, tint: 'gold', text: 'Build foundations in medicines, patient counselling and responsible pharmacy practice within a health team.', duration: 'Editable duration', entry: 'Editable entry requirements' },
  { title: 'Allied Health Sciences', icon: Users, tint: 'slate', text: 'Explore a broad health-sciences pathway with hands-on learning and a focus on serving communities well.', duration: 'Editable duration', entry: 'Editable entry requirements' },
]

const stories = [
  { category: 'Admissions', date: 'Date to be announced', title: 'Admissions information for the next intake', text: 'Application windows, requirements and intake details will be published here by the school administration.' },
  { category: 'Campus life', date: 'Date to be announced', title: 'Learning, service and student life at Ishaka', text: 'Discover a welcoming academic environment designed to help learners grow in skill, character and confidence.' },
  { category: 'Academic event', date: 'Date to be announced', title: 'School events and important notices', text: 'Check this space for official notices, academic events and community activities from the school.' },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span />{children}</p>
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [activeProgram, setActiveProgram] = useState<string | null>(null)
  const [applicationSent, setApplicationSent] = useState(false)
  const [contactSent, setContactSent] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)

  const filteredStories = useMemo(() => stories.filter((story) => `${story.title} ${story.text}`.toLowerCase().includes(search.toLowerCase())), [search])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> Admissions and intake information will be updated here by the school administration <button onClick={() => scrollTo('admissions')}>Learn more <ArrowRight size={14} /></button></div>
      <header className="site-header">
        <div className="container nav-wrap">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to home">
            <img src={logoImage} alt="Ishaka Adventist Hospital and Health Training Institutions logo" />
            <span><strong>Ishaka Adventist</strong><small>School of Nursing & Allied Health</small></span>
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
            {['About', 'Programs', 'Admissions', 'Fees', 'Student Portal', 'News & Events', 'Gallery', 'Contact'].map((item) => <button key={item} onClick={() => scrollTo(item === 'Student Portal' ? 'portal' : item.split(' ')[0].toLowerCase())}>{item}</button>)}
            <button className="nav-apply" onClick={() => scrollTo('admissions')}>Apply now <ArrowRight size={16} /></button>
          </nav>
          <div className="nav-actions"><button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search size={19} /></button><button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button></div>
        </div>
        {searchOpen && <div className="search-panel"><div className="container search-inner"><Search size={18} /><input autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search programs, admissions, news..." /><button onClick={() => { setSearch(''); setSearchOpen(false) }}><X size={18} /></button></div></div>}
      </header>

      <section id="home" className="hero">
        <img src={campusImage} alt="Aerial view of the Ishaka campus" className="hero-image" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy"><p className="eyebrow light">ISHaka · BUSHENYI-ISHAKA MUNICIPALITY</p><h1>Empowering the next generation of <em>healthcare professionals.</em></h1><p className="hero-sub">Quality education and professional training in nursing, midwifery, pharmacy and allied health sciences.</p><div className="hero-actions"><button className="button primary" onClick={() => scrollTo('admissions')}>Apply now <ArrowRight size={17} /></button><button className="button ghost" onClick={() => scrollTo('programs')}>Explore programs</button></div></div>
          <div className="hero-meta"><div><ShieldCheck size={20} /><span>Purpose-led learning</span></div><div><GraduationCap size={20} /><span>Future-ready skills</span></div><div><MapPin size={20} /><span>Ishaka Town, Uganda</span></div></div>
        </div>
      </section>

      <section className="trust-strip"><div className="container trust-grid"><p>Training for a healthier community</p><div><span>01</span> Learn with purpose</div><div><span>02</span> Practice with care</div><div><span>03</span> Serve with integrity</div></div></section>

      <section id="about" className="section about-section"><div className="container about-grid"><div><SectionLabel>About the school</SectionLabel><h2>A place to learn, <span>serve and grow.</span></h2><p className="lead">Ishaka Adventist School of Nursing and Midwifery / School of Allied Health Sciences is located in Ishaka Town, Bushenyi-Ishaka Municipality, Bushenyi District, Uganda.</p><p className="muted">The school’s information, history, leadership, accreditation details and staff profiles are maintained by the administration. This website provides a clear home for verified updates as they become available.</p><button className="text-link" onClick={() => scrollTo('contact')}>Talk to the school <ArrowRight size={16} /></button></div><div className="about-cards"><div className="info-card featured"><div className="card-icon"><HeartPulse /></div><h3>Vision</h3><p>Editable vision statement — to be supplied and approved by the school.</p></div><div className="info-card"><div className="card-icon green"><BookOpen /></div><h3>Mission</h3><p>Editable mission statement — to be supplied and approved by the school.</p></div><div className="info-card"><div className="card-icon gold"><Users /></div><h3>Core values</h3><p>Editable values — compassion, integrity and service can be updated by administrators.</p></div><div className="info-card"><div className="card-icon slate"><CalendarDays /></div><h3>School history</h3><p>Official history and milestones will be added here when supplied.</p></div></div></div></section>

      <section id="programs" className="section programs-section"><div className="container"><div className="section-head"><div><SectionLabel>Academic programs</SectionLabel><h2>Build your future in <span>healthcare.</span></h2></div><p>Explore pathways designed to help you develop practical knowledge, professional confidence and a heart for service.</p></div><div className="program-grid">{programs.map((program) => { const Icon = program.icon; return <article className={`program-card ${program.tint}`} key={program.title}><div className="program-top"><div className="program-icon"><Icon /></div><span className="arrow-circle"><ArrowRight size={16} /></span></div><h3>{program.title}</h3><p>{program.text}</p><div className="program-details"><span><Clock3 size={15} />{program.duration}</span><span><FileText size={15} />{program.entry}</span></div><div className="card-actions"><button onClick={() => setActiveProgram(activeProgram === program.title ? null : program.title)}>View details</button><button onClick={() => scrollTo('admissions')}>Apply now <ArrowRight size={15} /></button></div>{activeProgram === program.title && <div className="program-expand"><strong>Study options</strong><p>Editable study options and official entry requirements will be published here.</p></div>}</article> })}</div></div></section>

      <section id="admissions" className="section admissions-section"><div className="container admissions-grid"><div className="admissions-copy"><SectionLabel>Admissions</SectionLabel><h2>Your next chapter <span>starts here.</span></h2><p className="lead">Ready to take the first step? Submit an application of interest and the school administration can update you with verified intake information.</p><div className="steps"><div><b>01</b><span><strong>Complete the form</strong><small>Share your details and preferred program.</small></span></div><div><b>02</b><span><strong>Prepare documents</strong><small>Required documents will be confirmed by the school.</small></span></div><div><b>03</b><span><strong>Await confirmation</strong><small>Application status updates will be shared by administration.</small></span></div></div></div><form className="application-form" onSubmit={(e) => { e.preventDefault(); setApplicationSent(true) }}><div className="form-heading"><div><h3>Application of interest</h3><p>Fields marked with an asterisk are required.</p></div><FileText /></div>{applicationSent ? <div className="success-state"><CheckCircle2 size={40} /><h3>Application received</h3><p>Thank you. Your application of interest has been recorded for review. Official follow-up details will be added by the school.</p><button type="button" className="button primary" onClick={() => setApplicationSent(false)}>Submit another</button></div> : <><div className="form-grid"><label>Full name *<input required placeholder="Your full name" /></label><label>Phone number *<input required type="tel" placeholder="+256 ..." /></label><label>Email address<input type="email" placeholder="you@example.com" /></label><label>Program applying for *<select required defaultValue=""><option value="" disabled>Select a program</option>{programs.map(p => <option key={p.title}>{p.title}</option>)}</select></label><label>Previous school<input placeholder="School or institution" /></label><label>Intake<select defaultValue=""><option value="">Select intake (editable)</option><option>Intake information to be announced</option></select></label></div><label className="full-label">Message or academic qualifications<textarea rows={3} placeholder="Tell us a little about your academic background..." /></label><label className="upload">Upload documents <span>Choose files (optional)</span><input type="file" multiple /></label><button className="button primary full-button">Submit application <ArrowRight size={17} /></button></>}</form></div></section>

      <section id="fees" className="section fees-section"><div className="container"><div className="section-head"><div><SectionLabel>Fees & payment</SectionLabel><h2>Clear information for <span>planning ahead.</span></h2></div><p>Fee amounts are intentionally not published until verified and approved by the school administration.</p></div><div className="fees-table"><div className="fees-row fees-head"><span>Program</span><span>Tuition</span><span>Registration</span><span>Other charges</span></div>{programs.map((p) => <div className="fees-row" key={p.title}><strong>{p.title}</strong><span>To be confirmed</span><span>To be confirmed</span><span>Editable schedule</span></div>)}<div className="payment-note"><CheckCircle2 size={19} /><span><strong>Payment instructions</strong> Official payment channels and deadlines will be published here once supplied by the administration.</span></div></div></div></section>

      <section id="portal" className="section portal-section"><div className="container portal-card"><div><SectionLabel>Student portal</SectionLabel><h2>Everything you need, <span>in one place.</span></h2><p>Student login, admission information, timetable, results, announcements, documents and fee status are ready to connect to the school’s secure backend.</p><div className="portal-actions"><button className="button primary" onClick={() => alert('Student login will connect to the secure portal when backend access is configured.')}>{'Student login'}</button><button className="button light-button" onClick={() => alert('Registration will be enabled when student authentication is configured.')}>Create account</button></div></div><div className="portal-visual"><div className="portal-window"><div className="window-top"><span /><span /><span /></div><div className="portal-lines"><div className="portal-line strong" /><div className="portal-line" /><div className="portal-line short" /><div className="portal-stats"><span /><span /><span /></div></div></div></div></div></section>

      <section id="news" className="section news-section"><div className="container"><div className="section-head"><div><SectionLabel>News & events</SectionLabel><h2>Stay close to <span>campus life.</span></h2></div><button className="text-link" onClick={() => setSearchOpen(true)}>Search updates <Search size={16} /></button></div><div className="news-grid">{filteredStories.map((story) => <article className="news-card" key={story.title}><div className="news-image"><img src={campusImage} alt="Ishaka campus" /><span>{story.category}</span></div><div className="news-content"><small>{story.date}</small><h3>{story.title}</h3><p>{story.text}</p><button className="text-link">Read more <ArrowRight size={15} /></button></div></article>)}</div></div></section>

      <section id="gallery" className="section gallery-section"><div className="container"><div className="section-head"><div><SectionLabel>Campus gallery</SectionLabel><h2>See where learning <span>comes to life.</span></h2></div><p>Campus, classrooms, laboratories and student activities will be added here by the school.</p></div><div className="gallery-grid"><button className="gallery-main" onClick={() => setGalleryOpen(true)}><img src={campusImage} alt="Aerial view of campus" /><span>Campus view <ArrowRight size={15} /></span></button><button onClick={() => setGalleryOpen(true)}><img src={campusImage} alt="Campus buildings" /><span>Campus spaces</span></button><button onClick={() => setGalleryOpen(true)}><img src={campusImage} alt="School grounds" /><span>School life</span></button></div></div></section>

      <section id="contact" className="section contact-section"><div className="container contact-grid"><div><SectionLabel>Contact us</SectionLabel><h2>Let&apos;s connect with <span>Ishaka.</span></h2><p className="lead">Have a question about programs, admissions or student life? Reach out to the school using the verified contact details below.</p><div className="contact-list"><div><MapPin /><span><strong>Visit us</strong>Ishaka Town, Bushenyi-Ishaka Municipality,<br />Bushenyi District, Uganda</span></div><div><Phone /><span><strong>Phone</strong>Contact number to be supplied</span></div><div><Mail /><span><strong>Email</strong>Email address to be supplied</span></div></div></div><form className="contact-form" onSubmit={(e) => { e.preventDefault(); setContactSent(true) }}><h3>Send a message</h3>{contactSent ? <div className="success-state compact"><CheckCircle2 size={34} /><h3>Message ready to send</h3><p>Your message has been captured for the school&apos;s contact workflow.</p><button type="button" className="text-link" onClick={() => setContactSent(false)}>Send another</button></div> : <><label>Name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@example.com" /></label><label>Subject<input required placeholder="How can we help?" /></label><label>Message<textarea required rows={4} placeholder="Write your message..." /></label><button className="button primary full-button">Send message <ArrowRight size={17} /></button></>}</form></div></section>

      <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><img src={logoImage} alt="Ishaka Adventist logo" /><p>Ishaka Adventist School of Nursing and Midwifery / Allied Health Sciences.</p><span>Ishaka Town, Bushenyi District, Uganda</span></div><div><h4>Explore</h4><button onClick={() => scrollTo('about')}>About us</button><button onClick={() => scrollTo('programs')}>Academic programs</button><button onClick={() => scrollTo('admissions')}>Admissions</button><button onClick={() => scrollTo('portal')}>Student portal</button></div><div><h4>Resources</h4><button onClick={() => scrollTo('fees')}>Fees structure</button><button onClick={() => scrollTo('news')}>News & events</button><button onClick={() => scrollTo('gallery')}>Gallery</button><button onClick={() => scrollTo('contact')}>Contact us</button></div><div><h4>Connect</h4><p className="footer-contact"><Phone size={15} /> Contact number to be supplied</p><p className="footer-contact"><Mail size={15} /> Email to be supplied</p><button className="whatsapp" onClick={() => alert('WhatsApp contact will be connected when the official number is supplied.')}><MessageCircle size={17} /> WhatsApp us</button></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Ishaka Adventist School. All rights reserved.</span><span>Privacy policy · Terms & conditions</span></div></footer>

      {galleryOpen && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setGalleryOpen(false)}><button onClick={() => setGalleryOpen(false)} aria-label="Close gallery"><X /></button><img src={campusImage} alt="Aerial view of Ishaka campus" onClick={(e) => e.stopPropagation()} /></div>}
      <button className="floating-whatsapp" onClick={() => alert('WhatsApp contact will be connected when the official number is supplied.')} aria-label="Contact on WhatsApp"><MessageCircle /></button>
    </main>
  )
}
