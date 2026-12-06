import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import {
  AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Github, Instagram, Linkedin, Mail, MessageCircle, Play, X } from 'lucide-react'

const portrait = '/arsh-profile.png'
const decorations = [
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png', className: 'decor moon', x: -80, delay: .1, alt: '3D moon' },
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png', className: 'decor object-left', x: -80, delay: .25, alt: 'Abstract 3D object' },
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png', className: 'decor lego', x: 80, delay: .15, alt: '3D building block' },
  { src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png', className: 'decor object-right', x: 80, delay: .3, alt: 'Abstract 3D sculpture' },
]
const services = [
  ['Website Development', 'Personal and project websites with clear layouts, responsive pages, and practical features. My project work includes HTML, CSS, JavaScript, Node.js, and live dashboard interfaces.'],
  ['Idea to Live Website', 'From a rough idea to a polished, responsive website—planned, built, and ready to share.'],
  ['Frontend That Feels Right', 'Interactive pages made with HTML, CSS, and JavaScript, designed to feel clear and natural on every screen.'],
  ['Hardware Meets the Web', 'Connect ESP32 and RFID systems to dashboards that make real-world activity easy to see and manage.'],
  ['Give Your Website a Level-Up', 'Improve an existing site with cleaner layouts, mobile-friendly fixes, and practical new features.'],
]
const projects = [{ name: 'Smart Umbrella — Campus Sharing System', type: 'Personal · Working prototype' }]
const projectImages = [
  { src: '/projects/smart-umbrella/01-smart-umbrella-system.png', title: 'Smart Umbrella system', alt: 'Smart Umbrella system overview with the campus borrowing and operations experience' },
  { src: '/projects/smart-umbrella/02-homepage.png', title: 'Project homepage', alt: 'Smart Umbrella campus homepage with student and operator entry points' },
  { src: '/projects/smart-umbrella/03-account-access.png', title: 'Account access', alt: 'Smart Umbrella account access screen' },
  { src: '/projects/smart-umbrella/04-student-borrowing.png', title: 'Student borrowing', alt: 'Student umbrella borrowing flow' },
  { src: '/projects/smart-umbrella/05-operator-dashboard.png', title: 'Operator dashboard', alt: 'Operator dashboard showing station and umbrella status' },
  { src: '/projects/smart-umbrella/06-rfid-and-people.png', title: 'RFID and people', alt: 'RFID card and campus people management screens' },
  { src: '/projects/smart-umbrella/07-transaction-history.png', title: 'Transaction history', alt: 'Umbrella loan and return transaction history screens' },
  { src: '/projects/smart-umbrella/08-stations-and-analytics.png', title: 'Stations and analytics', alt: 'Station status and usage analytics screens' },
  { src: '/projects/smart-umbrella/09-explore-live-website.png', title: 'Website preview', alt: 'Smart Umbrella project website preview' },
]

function FadeIn({ children, delay = 0, duration = .7, x = 0, y = 30, className = '' }: {
  children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string
}) {
  return <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [.25, .1, .25, 1] }}>{children}</motion.div>
}

function ContactButton({ className = '', onClick }: { className?: string; onClick: () => void }) {
  return <button className={`contact-button ${className}`} type="button" onClick={onClick}>Contact Me <ArrowUpRight size={18} strokeWidth={2.4} /></button>
}

function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0); const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 160, damping: 22 }); const y = useSpring(my, { stiffness: 160, damping: 22 })
  const [active, setActive] = useState(false)
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect(); const dx = event.clientX - (rect.left + rect.width / 2); const dy = event.clientY - (rect.top + rect.height / 2)
    if (Math.abs(dx) < rect.width / 2 + 150 && Math.abs(dy) < rect.height / 2 + 150) { mx.set(dx / 3); my.set(dy / 3); setActive(true) }
    else reset()
  }
  const reset = () => { mx.set(0); my.set(0); setActive(false) }
  return <motion.div ref={ref} className={`magnet ${active ? 'magnet-active' : ''}`} style={{ x, y }} onMouseMove={move} onMouseLeave={reset}>{children}</motion.div>
}

function Hero({ onContact }: { onContact: () => void }) {
  return <section id="top" className="hero">
    <nav className="navbar" aria-label="Main navigation">
      <FadeIn delay={0} y={-20} className="nav-links"><a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><button type="button" onClick={onContact}>Contact</button></FadeIn>
    </nav>
    <div className="hero-title-clip"><FadeIn delay={.15} y={40}><h1 className="hero-heading">Hi, i&apos;m Arsh</h1></FadeIn></div>
    <Magnet><FadeIn delay={.6} y={30} className="portrait-wrap"><img className="hero-portrait" src={portrait} alt="Arsh, web developer" /></FadeIn></Magnet>
    <div className="hero-bottom"><FadeIn delay={.35} y={20}><p className="hero-tagline">Thoughtful websites. Useful digital experiences.</p></FadeIn><FadeIn delay={.5} y={20}><ContactButton onClick={onContact} /></FadeIn></div>
    <a href="#gallery" className="scroll-cue" aria-label="Scroll to selected work"><ArrowDown size={17} /></a>
  </section>
}

function MarqueeRow({ images, progress, reverse = false }: { images: string[]; progress: MotionValue<number>; reverse?: boolean }) {
  const x = useTransform(progress, [0, 1], reverse ? ['-20%', '0%'] : ['0%', '-20%'])
  return <motion.div className="marquee-track" style={{ x }}>
    {[...images, ...images, ...images].map((label, index) => <div className="marquee-chip" key={`${label}-${index}`}><span>SHAURYAARSH / WEB DEVELOPER</span><strong>{label}</strong></div>)}
  </motion.div>
}

function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])
  return <section className="marquee-section" id="gallery" ref={ref} aria-label="Selected visual work">
    <div className="marquee-row"><MarqueeRow images={['WEBSITES','WEB DEVELOPMENT','INTERFACES','CAMPUS IOT']} progress={progress} /></div>
    <div className="marquee-row"><MarqueeRow images={['JAVASCRIPT','NODE.JS','HTML / CSS','ESP32 + RFID']} progress={progress} reverse /></div>
  </section>
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  const words = text.split(' ')
  let charOffset = 0
  return <p className="animated-copy" ref={ref} aria-label={text}>{words.map((word, wordIndex) => {
    const start = charOffset; charOffset += word.length + 1
    return <span className="word" key={`${word}-${wordIndex}`}>{word.split('').map((char, charIndex) => {
      const index = start + charIndex
      return <RevealChar key={`${index}-${char}`} progress={scrollYProgress} index={index} total={text.length}>{char}</RevealChar>
    })}{wordIndex < words.length - 1 && <span> </span>}</span>
  })}</p>
}

function RevealChar({ progress, index, total, children }: { progress: MotionValue<number>; index: number; total: number; children: string }) {
  const start = index / total; const end = start + 1 / total
  const opacity = useTransform(progress, [start, end], [.2, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

function About({ onContact }: { onContact: () => void }) {
  const copy = "I’m Arsh, a web developer who enjoys turning ideas into clear, easy-to-use websites. I like thinking through how a page should look, how people will move through it, and what will make it feel simple on both desktop and mobile. I pay attention to the details—from layout and readability to the small interactions that make a website feel polished. I’m always learning, trying new tools, and improving how I build for the web. I enjoy the process of taking an idea from an early sketch to a finished experience that feels useful and thoughtfully made."
  return <section id="about" className="about-section">
    {decorations.map((item) => <FadeIn key={item.alt} delay={item.delay} duration={.9} x={item.x} className={item.className}><img src={item.src} loading="lazy" alt={item.alt} /></FadeIn>)}
    <div className="about-content"><FadeIn><h2 className="hero-heading section-heading">About me</h2></FadeIn><FadeIn delay={.1} className="about-copy-wrap"><AnimatedText text={copy} /></FadeIn><FadeIn delay={.25}><ContactButton onClick={onContact} /></FadeIn></div>
  </section>
}

function Services() {
  return <section id="services" className="services-section"><FadeIn><h2 className="section-heading services-heading">Services</h2></FadeIn><div className="service-list">{services.map(([name, description], index) => <FadeIn key={name} delay={index * .1} className="service-item"><span className="service-number">{String(index + 1).padStart(2, '0')}</span><div className="service-copy"><h3>{name}</h3><p>{description}</p></div></FadeIn>)}</div><FadeIn className="skills-block"><span className="skills-kicker">TOOLS USED IN MY PROJECTS</span><div className="skills-list"><span>HTML / CSS</span><span>JavaScript</span><span>Node.js</span><span>ESP32</span><span>RFID</span><span>Rain sensing</span></div></FadeIn></section>
}

function PrivacyPolicy() {
  return <section id="privacy" className="privacy-section"><div className="privacy-inner"><span className="privacy-kicker">SITE INFORMATION</span><h2>Privacy Policy</h2><p className="privacy-updated">Last updated: November 30, 2026</p><p>This portfolio is a personal showcase. It does not have a contact form, account sign-in, or built-in analytics or advertising trackers.</p><p>The site is hosted by Vercel. Its hosting services may process technical request information to deliver and protect the site. Read <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">Vercel’s Privacy Notice <ArrowUpRight size={14}/></a> for details about the hosting provider.</p><p>Some decorative images are loaded from Figma-hosted URLs, so your browser connects to that image host. Links to LinkedIn, GitHub, Instagram, and email also open services run by other providers. Their own privacy practices apply when you use them. If you email me, your message is handled by the email services involved.</p><p>For a privacy question about this portfolio, email <a href="mailto:arshshaurya00@gmail.com">arshshaurya00@gmail.com</a>.</p></div></section>
}

function ProjectImageGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = projectImages[activeIndex]
  const showImage = (direction: -1 | 1) => setActiveIndex((current) => (current + direction + projectImages.length) % projectImages.length)
  return <div className="project-image-gallery" aria-label="Smart Umbrella project images">
    <figure className="project-image-frame">
      <AnimatePresence initial={false} mode="wait">
        <motion.img key={activeImage.src} className="project-gallery-slide" src={activeImage.src} alt={activeImage.alt} loading="lazy"
          initial={{ opacity: 0, x: 70, rotateY: 72, scaleX: .9 }} animate={{ opacity: 1, x: 0, rotateY: 0, scaleX: 1 }} exit={{ opacity: 0, x: -55, rotateY: -82, scaleX: .88 }} transition={{ duration: .65, ease: [.22, .68, 0, 1] }} style={{ transformOrigin: 'right center' }} />
      </AnimatePresence>
      <button className="project-gallery-control previous" type="button" aria-label="Previous project photo" onClick={() => showImage(-1)}><ChevronLeft size={22}/></button>
      <button className="project-gallery-control next" type="button" aria-label="Next project photo" onClick={() => showImage(1)}><ChevronRight size={22}/></button>
      <figcaption><span>{activeImage.title}</span><span>{String(activeIndex + 1).padStart(2, '0')} / {String(projectImages.length).padStart(2, '0')}</span></figcaption>
    </figure>
    <div className="project-image-thumbnails" role="group" aria-label="Choose a Smart Umbrella project image">
      {projectImages.map((image, index) => <button key={image.src} type="button" className={index === activeIndex ? 'is-active' : ''} aria-label={`Show ${image.title}`} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
        <img src={image.src} alt="" loading="lazy" />
      </button>)}
    </div>
  </div>
}

function ProjectCard({ project, index, progress, total }: { project: typeof projects[number]; index: number; progress: MotionValue<number>; total: number }) {
  const targetScale = 1 - (total - 1 - index) * .03
  const scale = useTransform(progress, [0, 1], [1, targetScale])
  return <div className="project-card-shell" style={{ top: `calc(7.5rem + ${index * 28}px)` }}><motion.article className="project-card" style={{ scale }}>
    <div className="project-top"><span className="project-num">{String(index + 1).padStart(2, '0')}</span><div className="project-title"><span>{project.type}</span><h3>{project.name}</h3></div><span className="live-button prototype-label">Working prototype</span></div>
    <div className="project-details">
      <div className="project-description"><span className="project-kicker">CAMPUS IOT · SHARING SYSTEM</span><p>A campus umbrella borrowing and return prototype built around two ESP32 stations. RFID cards let students borrow at one station and return at another — “Take Anywhere, Return Anywhere.” A student portal and operator dashboard show station status, umbrella availability, and transaction history.</p><div className="project-tags"><span>ESP32</span><span>RFID</span><span>Node.js</span><span>JavaScript</span><span>HTML / CSS</span></div><a className="prototype-video-link" href="https://lnkd.in/p/dnS7YVV7" target="_blank" rel="noreferrer"><Play size={16} fill="currentColor"/><span>Watch the hardware talk to the web</span><ArrowUpRight size={15}/></a><p className="project-note">Station A includes rain detection. The physical umbrella lock is a planned enhancement.</p></div>
      <ProjectImageGallery />
    </div>
  </motion.article></div>
}

function Projects() {
  return <section id="projects" className="projects-section"><FadeIn><h2 className="section-heading project-heading hero-heading">Projects</h2></FadeIn><div className="project-stack-list">{projects.map((project, index) => <ProjectProgressCard key={project.name} project={project} index={index} total={projects.length} />)}</div></section>
}

function ProjectProgressCard({ project, index, total }: { project: typeof projects[number]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return <div ref={ref} className="project-card-container"><ProjectCard project={project} index={index} total={total} progress={scrollYProgress} /></div>
}

function ContactModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const subject = encodeURIComponent('Website enquiry')
  const message = encodeURIComponent('Hi Arsh, I saw your portfolio and would like to talk about a website. Let’s connect!')
  return <div className="contact-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title"><header className="contact-modal-header"><span>Contact Arsh</span><button type="button" aria-label="Close contact options" onClick={onClose}><X size={20}/></button></header><div className="contact-modal-body"><span className="contact-modal-kicker">Get in touch</span><h2 id="contact-modal-title">Let&apos;s talk.</h2><p>Choose whichever way works best for you.</p><div className="contact-option-grid">
    <a className="contact-option" data-channel="whatsapp" href={`https://wa.me/919229539352?text=${message}`} target="_blank" rel="noreferrer"><span className="contact-option-icon"><MessageCircle size={22}/></span><span><strong>WhatsApp</strong><small>Send me a message</small></span><ArrowUpRight size={18}/></a>
    <a className="contact-option" data-channel="email" href={`mailto:arshshaurya00@gmail.com?subject=${subject}&body=${message}`}><span className="contact-option-icon"><Mail size={22}/></span><span><strong>Email</strong><small>Write to me directly</small></span><ArrowUpRight size={18}/></a>
    <a className="contact-option" data-channel="linkedin" href="https://www.linkedin.com/in/arsh-kumar-b6a628315/" target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin size={22}/></span><span><strong>LinkedIn</strong><small>Find me on LinkedIn</small></span><ArrowUpRight size={18}/></a>
    <a className="contact-option" data-channel="instagram" href="https://www.instagram.com/shauryaarsh_/" target="_blank" rel="noreferrer"><span className="contact-option-icon"><Instagram size={22}/></span><span><strong>Instagram</strong><small>Say hello on Instagram</small></span><ArrowUpRight size={18}/></a>
    <a className="contact-option" data-channel="github" href="https://github.com/arshshaurya01" target="_blank" rel="noreferrer"><span className="contact-option-icon"><Github size={22}/></span><span><strong>GitHub</strong><small>See what I&apos;m building</small></span><ArrowUpRight size={18}/></a>
  </div></div></section></div>
}

function App() {
  const [contactOpen, setContactOpen] = useState(false)
  return <main className="page"><Hero onContact={() => setContactOpen(true)} /><Marquee /><About onContact={() => setContactOpen(true)} /><Services /><Projects /><PrivacyPolicy /><footer id="contact" className="footer"><div className="footer-brand"><span>ARSH <i>®</i></span><small>WEB DEVELOPER</small></div><nav className="footer-links" aria-label="Footer navigation"><a href="#about">ABOUT</a><a href="#services">SERVICES</a><a href="#projects">PROJECTS</a><a href="#privacy">PRIVACY</a></nav><div className="footer-socials"><a href="https://www.linkedin.com/in/arsh-kumar-b6a628315/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15}/> LINKEDIN <ArrowUpRight size={15}/></a><a href="https://github.com/arshshaurya01/arsh-portfolio" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={15}/> GITHUB <ArrowUpRight size={15}/></a><a href="https://www.instagram.com/shauryaarsh_/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={15}/> INSTAGRAM <ArrowUpRight size={15}/></a></div><a className="footer-email" href="mailto:arshshaurya00@gmail.com">EMAIL <ArrowUpRight size={16}/></a><span className="footer-copyright">© {new Date().getFullYear()} ARSH</span></footer>{contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}</main>
}

export default App
