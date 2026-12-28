import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, CalendarDays, Camera, Clock3, Coffee, Guitar, Heart,
  MapPin, MountainSnow, Snowflake, Sparkles,
} from 'lucide-react'

const photo = 'https://images.unsplash.com/photo-1744081780163-13c9bf48d683?auto=format&fit=crop&w=2200&q=86'

const activities = [
  {
    Icon: MountainSnow,
    title: 'A Little Mountain Adventure',
    text: "Let's enjoy the beautiful winter scenery, breathe some fresh mountain air, and take a peaceful walk together.",
    detail: 'Two sets of footprints',
    tone: 'mountain',
  },
  {
    Icon: Snowflake,
    title: 'Snowy Moments',
    text: "Let's play in the snow, laugh, and make some unforgettable memories.",
    detail: 'Snow giggles for two',
    tone: 'snow',
  },
  {
    Icon: Coffee,
    title: 'Hot Chocolate Time',
    text: 'Something warm, sweet, and cozy to make our winter day even more special.',
    detail: 'Two mugs, extra marshmallows',
    tone: 'cocoa',
  },
  {
    Icon: Camera,
    title: 'Little Memories',
    text: "Let's take some cute pictures to remember this beautiful day.",
    detail: 'Two silly snapshots',
    tone: 'memory',
  },
]

function Snowfall({ celebration = false }) {
  const flakes = Array.from({ length: celebration ? 42 : 30 }, (_, index) => index)
  return <div className={celebration ? 'snowfall snowfall--celebration' : 'snowfall'} aria-hidden="true">
    {flakes.map((index) => <i key={index} style={{
      '--flake-left': `${(index * 37 + 9) % 100}%`,
      '--flake-delay': `${-(index % 13) * 1.45}s`,
      '--flake-duration': `${10 + (index % 9) * 1.8}s`,
      '--flake-size': `${index % 5 === 0 ? 11 : 4 + (index % 3)}px`,
      '--flake-drift': `${(index * 17) % 56 - 28}px`,
    }}>{celebration && index % 3 === 0 ? '♡' : index % 4 === 0 ? '❄' : '✧'}</i>)}
  </div>
}

function Intro({ onOpen }) {
  const reduceMotion = useReducedMotion()
  const [opening, setOpening] = useState(false)

  function openSurprise() {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpen, reduceMotion ? 80 : 700)
  }

  return <motion.section className="intro" aria-label="A little winter date invitation"
    exit={{ opacity: 0, scale: 1.035, filter: 'blur(10px)' }} transition={{ duration: reduceMotion ? .15 : .65 }}>
    <img className="intro-photo" src={photo}
      srcSet="https://images.unsplash.com/photo-1744081780163-13c9bf48d683?auto=format&fit=crop&w=1200&q=82 1200w, https://images.unsplash.com/photo-1744081780163-13c9bf48d683?auto=format&fit=crop&w=2200&q=86 2200w"
      sizes="100vw" alt="Snow-covered evergreens and a quiet mountain range in winter" fetchPriority="high" />
    <div className="intro-filmgrain" aria-hidden="true" />
    <header className="intro-brand"><span className="brand-star"><Snowflake size={17} /></span><span>A LITTLE WINTER OUTING</span></header>
    <div className="intro-copy">
      <span className="intro-overline"><span /> A LITTLE NOTE, JUST FOR TUMEE <span /></span>
      <h1>Hey, Tumee! <em>♡</em></h1>
      <p>I have a little cozy surprise for you...</p>
      <div className="metal-note"><Guitar size={14} /><span>soft snow · a little heavy metal · warm cocoa</span><span className="metal-note-heart">♥</span></div>
      <motion.button className="open-surprise" type="button" onClick={openSurprise} disabled={opening}
        whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: .98 }}>
        {opening ? 'Just a little moment…' : 'Open your little surprise'}
        <Sparkles size={16} />
      </motion.button>
    </div>
    <div className="intro-bottom"><span>TUMEE + YOU · ONE WINTER DAY</span><span>JANUARY 03, 2027</span></div>
    <a className="photo-credit photo-credit--hero" href="https://unsplash.com/photos/snowy-mountain-range-with-evergreen-trees-wDgcKgAOccY" target="_blank" rel="noreferrer">Photo by Tristan Frank / Unsplash</a>
  </motion.section>
}

function SiteHeader() {
  return <header className="site-header">
    <a className="site-brand" href="#top" aria-label="A Little Winter Date, back to top">
      <span className="site-brand-mark"><Snowflake size={18} /></span>
      <span><small>A LITTLE</small><strong>winter outing?</strong></span>
    </a>
    <nav className="site-nav" aria-label="Invitation sections">
      <a href="#our-plan">Our little plan</a>
      <a href="#the-date">The date</a>
      <a className="nav-heart" href="#the-question" aria-label="The big question"><Heart size={16} /></a>
    </nav>
  </header>
}

function SectionEyebrow({ children }) {
  return <span className="section-eyebrow"><span className="eyebrow-rule" />{children}<span className="eyebrow-star">✳</span></span>
}

function InvitationLetter() {
  const reduceMotion = useReducedMotion()
  return <section className="invitation-section" id="invitation">
    <motion.div className="letter-wrap" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .12 }}>
      <div className="letter-card">
        <span className="letter-corner letter-corner--one" aria-hidden="true">✧</span>
        <span className="letter-corner letter-corner--two" aria-hidden="true">♡</span>
        <SectionEyebrow>A LITTLE THOUGHT I HAD</SectionEyebrow>
        <div className="letter-copy handwritten">
          <p className="letter-opening">Tumee, I was thinking...</p>
          <p>What if we took a tiny break from the busy world?</p>
          <p>Just you and me—the mountains, soft snow, warm cocoa, very silly photos, and a little heavy metal on the playlist.</p>
          <p>Wouldn't that be sweet?</p>
        </div>
        <div className="letter-divider"><span>❄</span></div>
        <p className="invitation-question">Tumee, would you like to come with me<br /><em>for a little winter date?</em></p>
        <a className="letter-next" href="#our-plan">Take a peek at our little plan <ArrowDown size={15} /></a>
      </div>
      <div className="letter-side-note handwritten"><span>more mittens...</span><strong>more marshmallows<br />more giggles ♡</strong></div>
    </motion.div>
  </section>
}

function PlanSection() {
  const reduceMotion = useReducedMotion()
  return <section className="plan-section section-pad" id="our-plan">
    <div className="section-inner">
      <motion.div className="section-heading" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65 }}>
        <SectionEyebrow>OUR LITTLE PLAN</SectionEyebrow>
        <h2>A day made of<br /><em>little lovely things.</em></h2>
        <p>No rush, no big itinerary. Just the two of us, a little snow, and a few lovely moments to keep.</p>
      </motion.div>
      <div className="activity-grid">
        {activities.map(({ Icon, title, text, detail, tone }, index) => <motion.article key={title} className={`activity-card activity-card--${tone}`}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: index * .08 }}>
          <div className="activity-top"><span className="activity-number">0{index + 1}</span><span className="activity-icon"><Icon size={21} strokeWidth={1.55} /></span></div>
          <div className="activity-art" aria-hidden="true"><span className="art-orbit" /><Icon size={43} strokeWidth={1.15} /><span className="art-spark">✧</span></div>
          <h3>{title}</h3>
          <p>{text}</p>
          <span className="activity-detail">{detail} <span>♡</span></span>
        </motion.article>)}
      </div>
    </div>
  </section>
}

function DateCard() {
  return <section className="date-section section-pad" id="the-date">
    <motion.div className="date-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
      <div className="date-decoration date-decoration--top" aria-hidden="true">✧ &nbsp; ❄ &nbsp; ✧</div>
      <SectionEyebrow>LET'S SAVE A LITTLE WINTER DAY</SectionEyebrow>
      <div className="date-layout">
        <div className="date-calendar">
          <span className="date-month">JANUARY</span>
          <span className="date-number">03</span>
          <span className="date-weekday">SUNDAY <i>·</i> 2027</span>
        </div>
        <div className="date-rule" aria-hidden="true" />
        <div className="date-details">
          <p className="date-note handwritten">Two cozy adventurers, one snowy day.</p>
          <div className="little-crew" aria-label="Tumee and you, just the two of you">
            <span className="crew-avatar crew-avatar--tumee">♡</span><span>TUMEE</span><b>+</b><span className="crew-avatar crew-avatar--you">✧</span><span>YOU</span><span className="crew-sparkle">♡</span>
          </div>
          <div className="date-detail"><span className="detail-icon"><MapPin size={16} /></span><span><small>OUR DESTINATION</small><strong>The mountains <em>· spot to decide</em></strong></span></div>
          <div className="date-detail"><span className="detail-icon"><Heart size={16} /></span><span><small>PICKUP PLAN</small><strong>I'll come pick you up ♡</strong></span></div>
          <div className="date-detail"><span className="detail-icon"><Clock3 size={16} /></span><span><small>MEET-UP TIME</small><strong>Let's decide together</strong></span></div>
          <div className="date-detail"><span className="detail-icon"><Snowflake size={16} /></span><span><small>DRESS CODE</small><strong>Cozy winter outfits</strong></span></div>
          <div className="date-detail"><span className="detail-icon"><Heart size={16} /></span><span><small>ONE LITTLE REQUEST</small><strong>Bring your warmest smile ♡</strong></span></div>
        </div>
      </div>
      <div className="date-bottom-line"><span>01</span><span>03</span><span>27</span></div>
      <div className="date-decoration date-decoration--bottom" aria-hidden="true">♡ &nbsp; ✧ &nbsp; ❄</div>
    </motion.div>
  </section>
}

function Celebration({ active }) {
  if (!active) return null
  return <div className="celebration" aria-hidden="true">{Array.from({ length: 34 }, (_, index) => <i key={index} style={{
    '--burst-left': `${(index * 41 + 5) % 100}%`,
    '--burst-delay': `${(index % 8) * .11}s`,
    '--burst-duration': `${2.9 + (index % 4) * .45}s`,
    '--burst-color': ['#e9c9cc', '#fff7ee', '#d5e4e5', '#d8c5a7'][index % 4],
  }}>{index % 2 === 0 ? '♡' : '❄'}</i>)}</div>
}

function BigQuestion() {
  const [answer, setAnswer] = useState('')
  const reduceMotion = useReducedMotion()
  return <section className="question-section" id="the-question">
    <div className="question-glow" aria-hidden="true" />
    <Celebration active={answer === 'yes'} />
    <motion.div className="question-content" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .75 }}>
      <span className="question-flake" aria-hidden="true">❄</span>
      <SectionEyebrow>THE QUESTION I'VE BEEN SAVING</SectionEyebrow>
      <h2>Tumee, what do you think?</h2>
      <p className="question-big">You and me,<br /><em>in the snow?</em></p>
      <p className="question-soft">One cute little mountain day, just the two of us. ♡</p>
      <div className="answer-buttons">
        <motion.button type="button" className="answer-button answer-button--yes" onClick={() => setAnswer('yes')}
          whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: .98 }}>
          <Heart size={17} fill="currentColor" /> YES, LET'S GO!
        </motion.button>
        <motion.button type="button" className="answer-button answer-button--maybe" onClick={() => setAnswer('maybe')}
          whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: .98 }}>
          Maybe... tell me more ♡ <ArrowRight size={15} />
        </motion.button>
      </div>
      <AnimatePresence mode="wait">
        {answer === 'yes' && <motion.div key="yes" className="answer-message answer-message--yes" role="status"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .3 }}>
          <span className="answer-message-heart">♡</span>
          <p><strong>YAY!! A snowy day with you sounds perfect! ♡</strong><br />I'll come pick you up—we'll bring the cocoa and sneak a little heavy metal into our winter adventure.</p>
        </motion.div>}
        {answer === 'maybe' && <motion.div key="maybe" className="answer-message answer-message--maybe" role="status"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .3 }}>
          <span className="answer-message-heart">✧</span>
          <p>No pressure at all! Take your time.<br />A little winter magic can wait. ♡</p>
        </motion.div>}
      </AnimatePresence>
      <span className="gentle-note">Both buttons stay right here. Choose whenever it feels right.</span>
    </motion.div>
  </section>
}

function LoveNote() {
  const [open, setOpen] = useState(false)
  return <section className="note-section section-pad" id="one-last-note">
    <div className="note-inner">
      <div className="note-topline"><span>A LITTLE NOTE</span><span>♡</span></div>
      <button className="note-toggle" type="button" aria-expanded={open} aria-controls="love-note" onClick={() => setOpen(!open)}>
        <span className="note-seal"><Heart size={16} fill="currentColor" /></span>
        <span className="note-toggle-text"><small>one last thing...</small><strong>{open ? 'Fold this little note' : 'There’s a little note for you'}</strong></span>
        <span className="note-toggle-symbol">{open ? '−' : '+'}</span>
      </button>
      <AnimatePresence initial={false}>{open && <motion.div id="love-note" className="note-paper"
        initial={{ opacity: 0, height: 0, y: -8 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -6 }} transition={{ duration: .42 }}>
        <div className="note-paper-copy handwritten">
          <p>Sometimes the best memories start with a small plan and someone lovely to share it with.</p>
          <p>No pressure at all. We can take our time planning a sweet little day for just us two—with snow, cocoa, and maybe a little heavy metal.</p>
          <p className="note-signoff">See you on January 3rd? ♡</p>
        </div>
      </motion.div>}</AnimatePresence>
    </div>
  </section>
}

function Invitation() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return <motion.main className="main-story" id="top" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
    <SiteHeader />
    <InvitationLetter />
    <PlanSection />
    <DateCard />
    <BigQuestion />
    <LoveNote />
    <footer className="footer"><span className="footer-snow"><Snowflake size={17} /></span><p>Made with a little courage and a lot of warmth. ♡</p>
      <a href="https://unsplash.com/photos/snowy-mountain-range-with-evergreen-trees-wDgcKgAOccY" target="_blank" rel="noreferrer">Mountain photo by Tristan Frank / Unsplash</a>
    </footer>
  </motion.main>
}

export default function App() {
  const [revealed, setRevealed] = useState(false)
  return <div className="site-shell"><Snowfall />
    <AnimatePresence mode="wait" initial={false}>
      {revealed ? <Invitation key="invitation" /> : <Intro key="intro" onOpen={() => setRevealed(true)} />}
    </AnimatePresence>
  </div>
}
