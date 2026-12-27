import { useState, useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './theme.css'
import './extra.css'
import Products from './Products.jsx'
import Footer from './Footer.jsx'

gsap.registerPlugin(ScrollTrigger)

// Put your friend's details here
const SHOP = {
  name: 'Life Care Medical Store',
  whatsapp: '917985242172', // 91 + 10 digit number
  address: 'Kajiyana, near Indian Overseas Bank, Ram Path, Ayodhya',
  instagram: 'https://www.instagram.com/__hashir__ahmad',
}

const wa = (msg) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`
const mapQuery = encodeURIComponent(SHOP.address)

// Safety rules come first
const RULES = [
  [/suicide|kill myself|end my life|want to die|khudkushi|marna chaht|zeher|zehar/i,
    'You are not alone. Please call Tele-MANAS on 14416 or 112 now, and ask someone you trust to stay with you.'],
  [/chest|breath|seene|saans|unconscious|faint|behosh|blood|khoon|seizure|daura|stroke|lakwa|poison/i,
    'This could be an emergency. Call 108 or 112, or go to the nearest hospital now.'],
  [/child|kid|baby|bach+a|bacch|pregnan|elderly|senior|years? old|\bsaal\b|budh|bujurg/i,
    'Please do not self-medicate children, pregnant women or seniors. Talk to our pharmacist or see a doctor.'],
  [/fever|bukhar/i, 'Rest, drink fluids and check your temperature. Ask a pharmacist before taking medicine. See a doctor if it is very high or lasts over 2 days.'],
  [/cough|cold|khansi|zukam|sardi|gala/i, 'Warm water, salt-water gargles and steam may help. See a doctor if it lasts over a week.'],
  [/diarr|loose|vomit|dast|ulti/i, 'Sip ORS, mixed as written on the packet. See a doctor if you pass little urine, notice blood or are not better in a day.'],
  [/skin|pimple|acne|dry|sunscreen/i, 'Start with a gentle face wash, moisturiser and sunscreen. See a skin doctor if it is painful or spreading.'],
]

function Logo() {
  return (
    <a href="#top" className="logo">
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
        <path d="M24 44C10 35 4 26 4 17a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 9-6 18-20 27Z" fill="#d64541" />
        <path d="M20 14h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill="#fff" />
      </svg>
      <span><b>Life Care</b><small>Medical Store</small></span>
    </a>
  )
}

function Chat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState([{ who: 'bot', text: 'Hello! Tell me your problem, for example: fever, cough, pimples.' }])

  const send = (e) => {
    e.preventDefault()
    const q = text.trim()
    if (!q) return
    const rule = RULES.find(([re]) => re.test(q))
    const reply = rule ? rule[1] : 'Our pharmacist can help you better with this.'
    setMsgs([...msgs, { who: 'me', text: q }, { who: 'bot', text: reply, ask: q }])
    setText('')
  }

  if (!open) return <button className="fab chat-btn" onClick={() => setOpen(true)}>Health assistant</button>
  return (
    <div className="chat">
      <div className="chat-head">Health assistant <button onClick={() => setOpen(false)} aria-label="Close">✕</button></div>
      <div className="log">
        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.who}`} ref={i === msgs.length - 1 ? (el) => { el?.scrollIntoView({ block: 'nearest' }) } : null}>
            {m.text}
            {m.ask && <a href={wa(`Hello, my problem is: ${m.ask}`)} target="_blank" rel="noreferrer">Chat with our pharmacist</a>}
          </div>
        ))}
      </div>
      <form onSubmit={send}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your problem" />
        <button>Send</button>
      </form>
      <small>This is not a substitute for advice from a doctor or pharmacist.</small>
    </div>
  )
}

const STEPS = [
  ['Send your list', 'Share medicine names or a photo of your prescription on WhatsApp.'],
  ['We confirm', 'The store replies with availability and price.'],
  ['Collect it', 'Pick up your order from our Ram Path store.'],
]

function useAnimations() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.line span', { yPercent: 110, duration: 0.9, stagger: 0.15, ease: 'power4.out' })
      gsap.from('.intro', { opacity: 0, y: 24, delay: 0.5, stagger: 0.12 })
      gsap.from('.visual', { opacity: 0, scale: 0.85, duration: 1.1, ease: 'back.out(1.6)' })
      gsap.fromTo('.ecg path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, repeat: -1, repeatDelay: 0.3, ease: 'none' })
      gsap.to('.pill', { y: -18, rotation: '+=12', duration: 2, yoyo: true, repeat: -1, stagger: 0.4, ease: 'sine.inOut' })
      gsap.to('.track', { xPercent: -50, duration: 22, repeat: -1, ease: 'none' })
      gsap.utils.toArray('.reveal').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 50, duration: 0.8, scrollTrigger: { trigger: el, start: 'top 85%' } }))
      gsap.from('.steps li', { opacity: 0, x: -60, stagger: 0.25, scrollTrigger: { trigger: '.steps', start: 'top 80%' } })
    })
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
    return () => { mm.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()) }
  }, [])
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'light' } catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* storage blocked */ }
  }, [theme])
  return [theme, () => setTheme(theme === 'light' ? 'dark' : 'light')]
}

export default function App() {
  const [theme, toggle] = useTheme()
  useAnimations()
  const [menu, setMenu] = useState(false)
  const order = wa('Hello, I would like to place an order.')

  return (
    <div id="top">
      <div className="progress" />
      <header>
        <Logo />
        <div className="right">
          <nav>
            <a href="#top">Home</a><a href="#about">About</a><a href="#products">Products</a><a href="#location">Location</a><a href="#contact">Contact</a>
            <button className="theme" onClick={toggle} aria-label="Switch theme">{theme === 'light' ? '🌙' : '☀️'}</button>
          </nav>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? '✕' : '☰'}</button>
        </div>
        {menu && (
          <div className="drawer" onClick={() => setMenu(false)}>
            <a href="#top">Home</a><a href="#about">About us</a><a href="#products">Products</a><a href="#location">Store location</a><a href="#contact">Contact</a>
            <a href={order} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          </div>
        )}
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="intro tag">Stay healthy, stay happy.</p>
            <h1><span className="line"><span>Your health,</span></span><span className="line"><span>our care.</span></span></h1>
            <p className="intro">Life Care Medical Store brings medicines, skin care and family health essentials to Ram Path, Ayodhya.</p>
            <div className="intro">
              <a className="btn wa" href={order} target="_blank" rel="noreferrer">Order on WhatsApp</a>
              <a className="btn" href="#products">See products</a>
            </div>
          </div>
          <div className="visual" aria-hidden="true">
            <svg className="ecg" viewBox="0 0 400 120">
              <path pathLength="1" d="M0 60H110l18-30 24 70 26-90 24 68 14-18H400" />
            </svg>
            <i className="pill p1" /><i className="pill p2" /><i className="pill p3" />
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">{[0, 1].map((n) => <span key={n}>Medicines ✚ Skin care ✚ Baby care ✚ Senior care ✚ Health devices ✚&nbsp;</span>)}</div>
        </div>

        <section id="about" className="about">
          <h2 className="reveal">About us</h2>
          <p className="reveal big">A neighbourhood medical store for every age, from newborns to grandparents.</p>
          <p className="reveal">Alongside medicines, we stock medical supplies, The Derma Co and Mamaearth products, and baby and senior care items.</p>
          <ol className="steps">
            {STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </section>

        <Products wa={wa} />

        <section id="location">
          <h2>Find us</h2>
          <p>{SHOP.address}</p>
          <iframe title="Store location map" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" />
          <a className="btn" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </section>
      </main>

      <Footer shop={SHOP} wa={wa} />

      <a className="fab wa" href={wa('Hello, I need some information.')} target="_blank" rel="noreferrer">WhatsApp</a>
      <Chat />
    </div>
  )
}