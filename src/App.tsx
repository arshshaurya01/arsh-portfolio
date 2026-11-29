import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Github, Instagram, Linkedin, X } from 'lucide-react'

type PanelName = 'about' | 'services' | 'projects' | 'contact' | 'privacy'
const navigation: { id: PanelName; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arsh-raj-b6a628315', Icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/arshshaurya01', Icon: Github },
  { label: 'Instagram', href: 'https://www.instagram.com/shauryaarsh_/', Icon: Instagram },
]

function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 160, damping: 22 })
  const y = useSpring(my, { stiffness: 160, damping: 22 })
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((event.clientX - (rect.left + rect.width / 2)) / 12)
    my.set((event.clientY - (rect.top + rect.height / 2)) / 12)
  }
  const reset = () => { mx.set(0); my.set(0) }
  return <motion.div ref={ref} className="magnet" style={{ x, y }} onMouseMove={move} onMouseLeave={reset}>{children}</motion.div>
}

function ContactButton({ onClick }: { onClick: () => void }) {
  return <button className="contact-button" type="button" onClick={onClick}>Contact Me <ArrowUpRight size={18} strokeWidth={2.4} /></button>
}

function Hero({ onOpen }: { onOpen: (panel: PanelName) => void }) {
  return <section className="hero">
    <nav className="navbar" aria-label="Main navigation">
      <div className="nav-links">{navigation.map((item) => <button key={item.id} type="button" onClick={() => onOpen(item.id)}>{item.label}</button>)}</div>
    </nav>
    <div className="hero-title-clip"><h1 className="hero-heading">Hi, I&apos;m Arsh</h1></div>
    <Magnet><div className="portrait-wrap"><img className="hero-portrait" src="/arsh-profile.png" alt="Arsh, web developer" /></div></Magnet>
    <div className="hero-bottom"><p className="hero-tagline">An experienced web developer creating useful digital experiences</p><ContactButton onClick={() => onOpen('contact')} /></div>
    <div className="home-footer"><span>SHAURYAARSH · WEB DEVELOPER</span><button type="button" onClick={() => onOpen('privacy')}>PRIVACY</button><div className="home-socials">{socialLinks.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={15} /></a>)}</div></div>
  </section>
}

function PanelContent({ panel, onOpen }: { panel: PanelName; onOpen: (panel: PanelName) => void }) {
  if (panel === 'about') return <div className="detail-copy-grid"><div><span className="detail-kicker">A LITTLE ABOUT ME</span><h2>Building useful things for the web.</h2><p>I’m Arsh, an experienced web developer who builds websites and useful digital experiences. I enjoy turning ideas into clear, easy-to-use interfaces and working with practical technology.</p><p>My Smart Umbrella project brings together a student portal, operator dashboard, ESP32 stations, RFID access, rain detection, and transaction tracking.</p><ContactButton onClick={() => onOpen('contact')} /></div><aside className="detail-side-card"><img src="/arsh-profile.png" alt="Arsh" /><span>ARSH</span><small>WEB DEVELOPER</small></aside></div>

  if (panel === 'services') return <div><span className="detail-kicker">WHAT I DO</span><h2>Services</h2><article className="service-detail-card"><span className="detail-index">01</span><div><h3>Website Development</h3><p>Personal and project websites with clear layouts, responsive pages, and practical features. My project work includes HTML, CSS, JavaScript, Node.js, and dashboard interfaces.</p></div></article><div className="detail-skills"><span className="detail-kicker">TOOLS USED IN MY PROJECTS</span><div className="skills-list"><span>HTML / CSS</span><span>JavaScript</span><span>Node.js</span><span>ESP32</span><span>RFID</span><span>Rain sensing</span></div></div></div>

  if (panel === 'projects') return <div><span className="detail-kicker">PERSONAL · WORKING PROTOTYPE</span><h2>Smart Umbrella</h2><p className="detail-lead">A campus sharing system with a “Take Anywhere, Return Anywhere” borrowing flow.</p><div className="project-detail-grid"><article className="project-detail-card"><h3>How it works</h3><p>Two ESP32-based stations use RFID cards to borrow and return umbrellas. A student portal and operator dashboard show station status, umbrella availability, and transaction history.</p><p>Station A also has rain detection. A physical umbrella lock is a planned enhancement.</p><div className="project-tags"><span>ESP32</span><span>RFID</span><span>Node.js</span><span>JavaScript</span><span>HTML / CSS</span></div></article><div className="project-preview-card"><span>SMART UMBRELLA</span><b>PROTOTYPE PREVIEW</b><div><i>STATION A</i><strong>Rain sensor</strong><small>Monitored</small></div><div><i>STATION B</i><strong>Return point</strong><small>Campus station</small></div><footer>TAKE ANYWHERE · RETURN ANYWHERE</footer></div></div></div>

  if (panel === 'contact') return <div className="contact-panel"><span className="detail-kicker">GET IN TOUCH</span><h2>Have a website idea?</h2><p className="detail-lead">Send me an email and tell me what you’re looking to build.</p><a className="contact-email-card" href="mailto:arshshaurya00@gmail.com"><span>EMAIL</span><strong>arshshaurya00@gmail.com</strong><ArrowUpRight size={22} /></a><div className="contact-social-list">{socialLinks.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer"><Icon size={18} />{label}<ArrowUpRight size={16} /></a>)}</div><button className="text-link-button" type="button" onClick={() => onOpen('privacy')}>Read the privacy policy <ArrowUpRight size={15} /></button></div>

  return <div className="privacy-panel"><span className="detail-kicker">SITE INFORMATION</span><h2>Privacy Policy</h2><p className="detail-muted">Last updated: November 30, 2026</p><p>This portfolio is a personal showcase. It does not have a contact form, account sign-in, or built-in analytics or advertising trackers.</p><p>The site is hosted by Vercel. Its hosting services may process technical request information to deliver and protect the site. Read <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">Vercel’s Privacy Notice <ArrowUpRight size={14} /></a> for details about the hosting provider.</p><p>Some decorative images are loaded from Figma-hosted URLs, so your browser connects to that image host. Links to LinkedIn, GitHub, Instagram, and email also open services run by other providers. Their own privacy practices apply when you use them. If you email me, your message is handled by the email services involved.</p><p>For a privacy question about this portfolio, email <a href="mailto:arshshaurya00@gmail.com">arshshaurya00@gmail.com</a>.</p></div>
}

function App() {
  const [activePanel, setActivePanel] = useState<PanelName | null>(null)
  useEffect(() => {
    if (!activePanel) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setActivePanel(null) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activePanel])

  return <main className="page"><Hero onOpen={setActivePanel} /><AnimatePresence>{activePanel && <motion.section className="detail-overlay" role="dialog" aria-modal="true" aria-label={`${activePanel} details`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }} transition={{ duration: .22 }}><header className="detail-header"><button className="back-button" type="button" onClick={() => setActivePanel(null)}><ArrowLeft size={18} /> HOME</button><span>ARSH <i>®</i></span><button className="close-button" type="button" aria-label="Close details" onClick={() => setActivePanel(null)}><X size={20} /></button></header><div className={`detail-content detail-${activePanel}`} key={activePanel}><PanelContent panel={activePanel} onOpen={setActivePanel} /></div></motion.section>}</AnimatePresence></main>
}

export default App
