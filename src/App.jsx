import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, CalendarDays, Clock3, Heart, MapPin,
  Snowflake, Sparkles, Star,
} from 'lucide-react'
import { AdventureArt, EnvelopeArt } from './Art.jsx'

const APPOINTMENT = Date.parse('2026-12-26T07:00:00+08:00')
const translations = {
  en: {
    pageTitle: 'A Little Winter Adventure', pageDescription: 'A little winter date invitation, planned with love.',
    brandTop: 'THE WINTER EDIT', brandBottom: 'our little day', brandLabel: 'A Little Winter Adventure, back to the top',
    language: 'Language', openingAria: 'Winter invitation', edition: 'A DECEMBER LITTLE THING',
    openingEyebrow: 'JUST BETWEEN US', whisper: 'pssst... someone has a little surprise for you ♡',
    openingTitle: <>There’s a little<br /><em>winter story</em><br />with your name on it.</>,
    openingIntro: "You've been invited to a little winter adventure.", openingScript: 'I saved you the coziest little day.',
    openButton: 'Open your invitation', openingButtonBusy: 'A little something for you…',
    envelopeCaption: 'sealed with a little love', openingFootLeft: 'AN INVITATION TO BE A LITTLE HAPPIER',
    headerDate: 'DEC 26, 2026', heroEyebrow: 'YOUR LITTLE WINTER INVITATION',
    heroTitle: <>Let’s make a<br /><em>little winter</em><br />memory together.</>,
    heroSub: 'One snowy day, two people, countless little moments.', firstHello: 'OUR FIRST HELLO',
    scrollCue: 'TAKE A LITTLE LOOK', baselineMiddle: 'A LITTLE ADVENTURE MADE FOR TWO',
    baselinePlace: 'ULAANBAATAR · MONGOLIA', month: 'DECEMBER', ordinal: 'th', weekday: 'SATURDAY',
    dateEyebrow: 'PUT A LITTLE SNOW DAY ASIDE', bringWinter: 'Bring a little winter wonder',
    countdownUnits: ['days', 'hours', 'minutes', 'seconds'], countdownAria: 'until our date',
    countdownNote: 'Counting down to our little day together', saveDate: 'Save the date',
    itineraryLabel: 'THE DAY, IN LITTLE CHAPTERS', itineraryTitle: <>Six small stops.<br /><em>One lovely day.</em></>,
    itineraryIntro: 'Nothing too grand. Just a few of my favorite little things, shared with you.',
    stops: [
      ['The little meeting', 'FIRST STOP', '07:00 AM', 'Ulaan Khuaran Bus Stop', "Our little adventure begins here. Don't be late! I'll be waiting for you."],
      ['A walk in the snow', 'FRESH AIR', 'MORNING', 'Bogd Khan Mountain', "Let's escape the busy city, breathe the fresh winter air, and enjoy a peaceful walk surrounded by beautiful snowy mountains."],
      ['A little sled adventure', 'LET’S PLAY', 'LATE MORNING', 'A snowy hillside', "Time to act like little kids again! Let's go sledding, laugh a lot, and enjoy the snow."],
      ['Hot chocolate break', 'WARM UP', 'AFTERNOON', 'Somewhere cozy', 'After all that winter fun, let\'s warm up with some delicious hot chocolate. Extra marshmallows, please!'],
      ['A food date', 'GOOD FOOD', 'BACK IN THE CITY', 'Let’s find a cozy little table', "After coming back to the city, let's find something delicious to eat and enjoy a cozy meal together."],
      ['A little art & culture', 'ONE LAST STOP', 'EVENING', 'National Art Gallery of Mongolia', "Let's end our little adventure by exploring beautiful paintings, discovering different stories through art, and spending a little more time together."],
    ],
    remindersLabel: 'A TINY LITTLE HEADS-UP', remindersTitle: <>Little things<br /><em>to remember.</em></>,
    remindersIntro: 'A few cozy things to make our snow day even sweeter.',
    bundled: 'bundled up = extra cute ♡',
    reminders: [
      ['🧣', 'Wear something warm', 'The best winter outfit has room for one more cozy layer.'],
      ['🥾', 'Comfortable shoes', 'We have a little walking to do, so bring your comfiest pair.'],
      ['🧤', 'Gloves & a scarf', 'Your hands deserve to stay warm while we make snow-day memories.'],
      ['🧥', 'Dress code', 'Dress warmly and get 1,000 lan.'],
      ['☺', 'Bring your cutest smile', 'Though I have a feeling you bring that one everywhere.'],
    ],
    answerLabel: 'THE MOST IMPORTANT PART', questionTitle: <>So… what do you<br /><em>say? ♡</em></>,
    acceptedTitle: <>YAYYYYY! <em>♡</em></>,
    questionText: 'Would you like to spend this little winter adventure with me?',
    acceptedText: "I can't wait to spend this day with you. December 26th is going to be a little more special. See you at 07:00 AM! P.S. Don't forget your gloves! ❄️",
    yesButton: 'Yes! Let’s go', yesButtonAccepted: 'It’s a date ♡', maybeButton: 'I need a little convincing...',
    acceptedNote: ["I can't wait to spend this day with you.", "See you at 07:00 AM. Don't forget your gloves! ❄️"],
    acceptedCelebration: 'YAYYYYY! ♡',
    doodleAlt: 'A little doodle of two bundled-up friends holding hands',
    noteToggleIntro: 'one last little thing...', noteOpen: 'Fold my note gently', noteClosed: 'There’s a tiny note for you',
    letter: [
      'Maybe it\'s just another winter day for everyone else, but I thought it would be nice to make it a little different for us.',
      "I don't need anything extraordinary. A little walk, some laughter, warm chocolate, good food, and your company would be more than enough.",
      "Let's make a memory worth smiling about.",
    ],
    signOff: 'See you soon. ♡', footer: 'A little winter adventure, made with a little love.',
    calendarTitle: 'A Little Winter Adventure', calendarDescription: 'A snowy day, hot chocolate, and a little adventure together.',
    calendarLocation: 'Ulaan Khuaran Bus Stop',
    convince: ["I'll share my hot chocolate with you! ☕", 'We can take the cutest winter pictures together! 📸', 'I promise to make you laugh! ♡', "Come onnn, it's a winter adventure! 🥺"],
  },
  mn: {
    pageTitle: 'Өвлийн бяцхан аялал', pageDescription: 'Хайраар төлөвлөсөн өвлийн бяцхан болзооны урилга.',
    brandTop: 'ӨВЛИЙН ТЭМДЭГЛЭЛ', brandBottom: 'бидний бяцхан өдөр', brandLabel: 'Өвлийн бяцхан аялал, эхлэл рүү буцах',
    language: 'Хэл сонгох', openingAria: 'Өвлийн урилга', edition: 'АРВАН ХОЁРДУГААР САРЫН БЯЦХАН БЭЛЭГ',
    openingEyebrow: 'ЗӨВХӨН БИД ХОЁРЫН ДУНД', whisper: 'нууцхан хэлэхэд... чамд нэг бяцхан сюрприз байна ♡',
    openingTitle: <>Чиний нэртэй<br /><em>өвлийн бяцхан</em><br />түүх эхэлж байна.</>,
    openingIntro: 'Чамайг өвлийн бяцхан адал явдалд урьж байна.', openingScript: 'Хамгийн дулаахан өдрийг чамд хадгалсан.',
    openButton: 'Урилгаа нээх', openingButtonBusy: 'Чамд зориулсан бяцхан зүйл…',
    envelopeCaption: 'хайраар битүүмжлэв', openingFootLeft: 'БЯЦХАН АЗ ЖАРГАЛЫН УРИЛГА',
    headerDate: '2026 ОНЫ 12 САРЫН 26', heroEyebrow: 'ЧАМД ЗОРИУЛСАН ӨВЛИЙН УРИЛГА',
    heroTitle: <>Хамтдаа өвлийн<br /><em>бяцхан дурсамж</em><br />бүтээцгээе.</>,
    heroSub: 'Цастай нэг өдөр, хоёр хүн, тоо томшгүй бяцхан мөч.', firstHello: 'АНХ УУЛЗАХ ГАЗАР',
    scrollCue: 'АЯЛЛАА ҮЗЭХ', baselineMiddle: 'ХОЁР ХҮНД ЗОРИУЛСАН БЯЦХАН АЯЛАЛ',
    baselinePlace: 'УЛААНБААТАР · МОНГОЛ УЛС', month: 'АРВАН ХОЁРДУГААР САР', ordinal: '', weekday: 'БЯМБА',
    dateEyebrow: 'ЦАСАН ӨДРӨӨ ТОВЛООРОЙ', bringWinter: 'Өвлийн дулаан хувцсаа бэлдээрэй',
    countdownUnits: ['өдөр', 'цаг', 'минут', 'секунд'], countdownAria: 'уулзах хүртэл',
    countdownNote: 'Бидний бяцхан өдөр хүртэл тоолж байна', saveDate: 'Календарьт хадгалах',
    itineraryLabel: 'БИДНИЙ ӨДРИЙН БЯЦХАН БҮЛГҮҮД', itineraryTitle: <>Зургаан бяцхан зогсоол.<br /><em>Гоё нэг өдөр.</em></>,
    itineraryIntro: 'Том зүйл хэрэггүй ээ. Чамтай хуваалцах дуртай хэдхэн бяцхан мөч.',
    stops: [
      ['Бяцхан уулзалт', 'ЭХНИЙ ЗОГСООЛ', '07:00', 'Улаан Хуарангийн автобусны буудал', 'Бидний аялал эндээс эхэлнэ. Хоцорч болохгүй шүү, би чамайг хүлээж байна.'],
      ['Цасан дундах алхалт', 'ЦЭВЭР АГААР', 'ӨГЛӨӨ', 'Богд хан уул', 'Хотын хөл хөдөлгөөнөөс түр холдож, өвлийн цэвэр агаараар амьсгалан, цаст уулсын дунд тайван алхъя.'],
      ['Чаргатай бяцхан аялал', 'ТОГЛОЦГООЁ', 'ҮДИЙН ӨМНӨ', 'Цастай уулын энгэр', 'Дахиад жаахан хүүхэд шиг байцгаая! Чаргаар гулгаж, инээлдэн цасаа зугаатай өнгөрөөе.'],
      ['Халуун шоколадны завсарлага', 'ДУЛААЦЪЯ', 'ҮДЭЭС ХОЙШ', 'Дулаахан тухтай газар', 'Өвлийн зугаатай өдрийн дараа амттай халуун шоколад ууж дулаацъя. Нэмэлт маршмеллоу авна шүү!'],
      ['Хамтдаа хооллох болзоо', 'АМТТАЙ ХООЛ', 'ХОТ РУУ БУЦААД', 'Тухтайхан ширээ олъё', 'Хот руу буцаж ирээд амттай хоол сонгон, тухтай орчинд хамтдаа хооллоё.'],
      ['Урлаг, соёлын бяцхан аялал', 'СҮҮЛИЙН ЗОГСООЛ', 'ОРОЙ', 'Монголын Уран зургийн галерей', 'Сайхан зургууд үзэж, урлагаар дамжсан өөр өөр түүхтэй танилцаад, хамтдаа жаахан илүү цаг өнгөрөөж өдрөө дуусгая.'],
    ],
    remindersLabel: 'ЖААХАН САНУУЛАХАД', remindersTitle: <>Санах бяцхан<br /><em>зүйлс.</em></>,
    remindersIntro: 'Цасан өдрийг маань улам гоё болгох хэдэн бяцхан зүйл.',
    bundled: 'дулаан хувцаславал бүр хөөрхөн ♡',
    reminders: [
      ['🧣', 'Дулаан хувцаслаарай', 'Өвлийн хувцсандаа дахиад нэг дулаан давхарга нэмээрэй.'],
      ['🥾', 'Эвтэйхэн гутал', 'Бид жаахан алхана, хамгийн эвтэйхэн гутлаа өмсөөрэй.'],
      ['🧤', 'Бээлий, ороолт', 'Цасан дундах дурсамж бүтээхдээ гараа дулаан байлгаарай.'],
      ['🧥', 'Хувцаслалтын код', 'Дулаан явбал 1000 лан'],
      ['☺', 'Хөөрхөн инээмсэглэл', 'Гэхдээ чи инээмсэглэлээ хаа ч авч явдаг байх аа.'],
    ],
    answerLabel: 'ХАМГИЙН ЧУХАЛ ХЭСЭГ', questionTitle: <>Тэгэхээр… юу<br /><em>гэж хэлэх вэ? ♡</em></>,
    acceptedTitle: <>ЯАЯЯЯЯ! <em>♡</em></>,
    questionText: 'Надтай хамт өвлийн бяцхан аялалд явах уу?',
    acceptedText: 'Чамтай энэ өдрийг хамт өнгөрөөхийг тэсэн ядан хүлээж байна. Арван хоёрдугаар сарын 26 бүр ч онцгой өдөр болно. 07:00 цагт уулзъя! Жич: Бээлийгээ мартав аа! ❄️',
    yesButton: 'Тэгье, явъя!', yesButtonAccepted: 'Болзлоо шүү ♡', maybeButton: 'Жаахан ятгаач...',
    acceptedNote: ['Чамтай энэ өдрийг хамт өнгөрөөхийг тэсэн ядан хүлээж байна.', '07:00 цагт уулзъя. Бээлийгээ мартав аа! ❄️'],
    acceptedCelebration: 'ЯАЯЯЯЯ! ♡',
    doodleAlt: 'Дулаан хувцасласан хоёр хүн хөтлөлцсөн бяцхан зураг',
    noteToggleIntro: 'бас нэг бяцхан зүйл...', noteOpen: 'Захиаг минь эвхэх', noteClosed: 'Чамд зориулсан бяцхан захиа байна',
    letter: [
      'Бусдад энэ өдөр жирийн нэг өвлийн өдөр байж болох ч бидэнд арай өөр, онцгой болгох сайхан санагдлаа.',
      'Надад онцгой зүйл хэрэггүй ээ. Жаахан алхалт, инээд хөөр, халуун шоколад, амттай хоол, бас чиний хамт байхад л хангалттай.',
      'Инээмсэглэн дурсах сайхан мөч бүтээцгээе.',
    ],
    signOff: 'Удахгүй уулзъя. ♡', footer: 'Хайраар бүтээсэн өвлийн бяцхан аялал.',
    calendarTitle: 'Өвлийн бяцхан аялал', calendarDescription: 'Цастай өдөр, халуун шоколад, хамтдаа хийх бяцхан аялал.',
    calendarLocation: 'Улаан Хуарангийн автобусны буудал',
    convince: ['Халуун шоколадаа чамтай хувааж ууна шүү! ☕', 'Хамтдаа өвлийн хамгийн хөөрхөн зургууд авъя! 📸', 'Чамайг инээлгэхээ амлаж байна! ♡', 'Өвлийн аялал шүү дээ, явъя л даа! 🥺'],
  },
}

function saveCalendarEvent(t) {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//A Little Winter Adventure//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', 'UID:winter-adventure-20261226',
    'DTSTAMP:' + new Date().toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}Z$/, 'Z'),
    'DTSTART:20261225T230000Z', 'DTEND:20261226T150000Z',
    'SUMMARY:' + t.calendarTitle, 'DESCRIPTION:' + t.calendarDescription, 'LOCATION:' + t.calendarLocation,
    'END:VEVENT', 'END:VCALENDAR',
  ]
  const file = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const link = document.createElement('a')
  const address = URL.createObjectURL(file)
  link.href = address
  link.download = 'little-winter-adventure.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(address), 1000)
}

function Snowfall() {
  return <div className="snowfall" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{
    '--left': ((i * 37 + 8) % 100) + '%', '--delay': (-(i % 11) * 1.7) + 's',
    '--duration': (12 + (i % 8) * 2) + 's', '--size': (3 + (i % 3) * 2) + 'px',
    '--drift': (((i * 13) % 50) - 25) + 'px',
  }} />)}</div>
}

function LanguagePicker({ language, onChange, label }) {
  return <div className="language-picker" role="group" aria-label={label}>
    {['mn', 'en'].map((code) => <button type="button" key={code} className={language === code ? 'language-option is-active' : 'language-option'}
      aria-pressed={language === code} onClick={() => onChange(code)}>{code === 'mn' ? 'MN' : 'EN'}</button>)}
  </div>
}

function Brand({ t }) {
  return <a className="brand" href="#top" aria-label={t.brandLabel}>
    <span className="brand-mark" aria-hidden="true"><Snowflake size={20} strokeWidth={1.5} /></span>
    <span className="brand-words"><span>{t.brandTop}</span><strong>{t.brandBottom}</strong></span>
  </a>
}

function Countdown({ t }) {
  const [remaining, setRemaining] = useState(() => Math.max(0, APPOINTMENT - Date.now()))
  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(Math.max(0, APPOINTMENT - Date.now())), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const seconds = Math.floor(remaining / 1000)
  const values = [Math.floor(seconds / 86400), Math.floor((seconds % 86400) / 3600), Math.floor((seconds % 3600) / 60), seconds % 60]
  return <div className="countdown" aria-label={values.join(' · ') + ' ' + t.countdownAria}>
    {values.map((value, i) => <div className="count-cell" key={i}><span className="count-value">{String(value).padStart(2, '0')}</span><span className="count-label">{t.countdownUnits[i]}</span></div>)}
  </div>
}

function Intro({ onOpen, language, onLanguageChange, t }) {
  const reduceMotion = useReducedMotion()
  const [opening, setOpening] = useState(false)
  function openInvitation() {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpen, reduceMotion ? 50 : 780)
  }
  return <motion.section className="opening" aria-label={t.openingAria} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .55 }}>
    <div className="opening-landscape" aria-hidden="true">
      <div className="opening-moon" /><div className="opening-hill opening-hill--back" /><div className="opening-hill opening-hill--front" />
      <span className="landscape-sprig sprig-one">✳</span><span className="landscape-sprig sprig-two">✳</span>
      <div className="cabin-lights"><i /><i /><i /><i /><i /></div>
    </div>
    <header className="opening-top"><Brand t={t} /><div className="opening-controls"><LanguagePicker language={language} onChange={onLanguageChange} label={t.language} /><span className="opening-edition"><Sparkles size={13} /> {t.edition}</span></div></header>
    <div className="opening-content">
      <motion.div className="opening-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
        <div className="eyebrow"><span className="eyebrow-line" /> {t.openingEyebrow} <Heart size={13} /></div>
        <p className="opening-whisper">{t.whisper}</p>
        <h1>{t.openingTitle}</h1>
        <p className="opening-intro">{t.openingIntro}</p>
        <p className="handwritten opening-script">{t.openingScript}</p>
      </motion.div>
      <motion.div className="opening-envelope" initial={{ opacity: 0, scale: .9, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .95, delay: .18 }}>
        <motion.div className={'envelope-holder ' + (opening ? 'envelope-holder--open' : '')} animate={opening ? { y: -8 } : { y: [0, -6, 0] }} transition={opening ? { duration: .45 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
          <EnvelopeArt open={opening} language={language} />
        </motion.div>
        <motion.button className="button button--berry opening-button" type="button" onClick={openInvitation} disabled={opening}>
          {opening ? t.openingButtonBusy : t.openButton} <Heart size={16} fill="currentColor" />
        </motion.button>
        <span className="envelope-caption">{t.envelopeCaption} <span>♡</span></span>
      </motion.div>
    </div>
    <div className="opening-foot"><span>{t.openingFootLeft}</span><span>26 · XII · MMXXVI</span></div>
  </motion.section>
}

function SectionHeading({ label, title, text, centered = true }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={'section-heading ' + (centered ? 'section-heading--center' : '')}
    initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
    <span className="eyebrow"><span className="eyebrow-line" /> {label} <span className="heading-spark">✳</span></span>
    <h2>{title}</h2>{text && <p>{text}</p>}
  </motion.div>
}

function Timeline({ t, language }) {
  const reduceMotion = useReducedMotion()
  const sceneIds = ['meeting', 'walk', 'sled', 'cocoa', 'food', 'gallery']
  const times = language === 'mn' ? ['07:00', 'ӨГЛӨӨ', 'ҮДИЙН ӨМНӨ', 'ҮДЭЭС ХОЙШ', 'ХОТ РУУ БУЦААД', 'ОРОЙ'] : ['07:00 AM', 'MORNING', 'LATE MORNING', 'AFTERNOON', 'BACK IN THE CITY', 'EVENING']
  return <section className="section itinerary" id="itinerary">
    <div className="section-inner">
      <SectionHeading label={t.itineraryLabel} title={t.itineraryTitle} text={t.itineraryIntro} />
      <div className="timeline"><span className="timeline-thread" aria-hidden="true" />
        {t.stops.map(([name, tag, time, place, text], index) => <motion.article
          className={'stop-card ' + (index % 2 ? 'stop-card--reverse' : '')} key={sceneIds[index]}
          initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .15 }} transition={{ duration: .6 }}>
          <div className="stop-art-wrap"><AdventureArt scene={sceneIds[index]} language={language} /><span className="stop-number">{String(index + 1).padStart(2, '0')}</span><span className="art-caption">{tag} <span>♡</span></span></div>
          <div className="stop-copy"><span className="stop-time"><Clock3 size={14} /> {times[index]}</span><h3>{name}<span className="stop-heart"> ♡</span></h3>
            <p>{text}</p><span className="stop-place"><MapPin size={14} strokeWidth={1.7} /> {place}</span></div>
        </motion.article>)}
      </div>
    </div>
  </section>
}

function DateCard({ t }) {
  return <motion.section className="date-section" id="the-day" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
    <div className="date-card"><div className="date-deco date-deco--top" aria-hidden="true">✳ &nbsp; ✦ &nbsp; ♡</div>
      <span className="eyebrow"><span className="eyebrow-line" /> {t.dateEyebrow}</span>
      <div className="date-layout"><div><p className="date-month">{t.month}</p><div className="date-day">26<span>{t.ordinal}</span></div><p className="date-weekday">{t.weekday} <span>·</span> 2026</p></div>
        <div className="date-divider" aria-hidden="true" /><div className="date-details">
          <span className="date-detail"><Clock3 size={18} /><strong>{t.stops[0][2]}</strong></span>
          <span className="date-detail"><MapPin size={18} /><strong>{t.stops[0][3]}</strong></span>
          <span className="date-detail"><Snowflake size={18} /><strong>{t.bringWinter}</strong></span>
        </div>
      </div>
      <Countdown t={t} /><p className="date-note handwritten">{t.countdownNote}</p>
      <button className="calendar-link" type="button" onClick={() => saveCalendarEvent(t)}>
        <CalendarDays size={16} /> {t.saveDate} <ArrowUpRight size={15} />
      </button>
      <div className="date-deco date-deco--bottom" aria-hidden="true">♡ &nbsp; ✦ &nbsp; ✳</div>
    </div>
  </motion.section>
}

function Reminders({ t }) {
  return <section className="section details" id="little-things"><div className="section-inner details-layout">
    <div className="details-intro"><SectionHeading centered={false} label={t.remindersLabel} title={t.remindersTitle} text={t.remindersIntro} />
      <span className="handwritten details-handwritten">{t.bundled}</span></div>
    <div className="reminder-list">{t.reminders.map(([icon, title, text], index) => <motion.div className="reminder" key={title}
      initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .4, delay: index * .08 }}>
      <span className="reminder-icon" aria-hidden="true">{icon}</span>
      <span className="reminder-copy"><strong>{title}</strong><span>{text}</span></span><span className="reminder-check" aria-hidden="true">♡</span>
    </motion.div>)}</div>
  </div></section>
}

function Confetti({ active }) {
  if (!active) return null
  return <div className="celebration" aria-hidden="true">{Array.from({ length: 42 }, (_, i) => <i key={i} style={{
    '--confetti-x': ((i * 47 + 9) % 100) + '%', '--confetti-delay': ((i % 9) * .085) + 's',
    '--confetti-color': ['#c9828d', '#dfba91', '#9ab7c4', '#b8a3ca', '#fff'][i % 5],
    '--confetti-rotation': ((i * 79) % 360) + 'deg',
  }}>{i % 3 === 0 ? '♡' : '✦'}</i>)}</div>
}

function Answer({ t }) {
  const [accepted, setAccepted] = useState(false)
  const [replyIndex, setReplyIndex] = useState(-1)
  return <section className="answer-section" id="the-question"><Confetti active={accepted} /><div className="answer-content">
    <span className="eyebrow"><span className="eyebrow-line" /> {t.answerLabel}</span><span className="answer-spark" aria-hidden="true">✳</span>
    <h2>{accepted ? t.acceptedTitle : t.questionTitle}</h2>
    <p>{accepted ? t.acceptedText : t.questionText}</p>
    <div className="answer-actions"><button type="button" className="button button--berry yes-button" onClick={() => setAccepted(true)}>
      {accepted ? t.yesButtonAccepted : t.yesButton} <Heart size={17} fill="currentColor" /></button>
      {!accepted && <button type="button" className="button button--soft" onClick={() => setReplyIndex((replyIndex + 1) % t.convince.length)}>{t.maybeButton} <Sparkles size={16} /></button>}
    </div>
    <AnimatePresence mode="wait">{replyIndex >= 0 && !accepted && <motion.div className="convince-note" key={replyIndex} role="status"
      initial={{ opacity: 0, y: 9, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .25 }}>
      <span aria-hidden="true">♡</span> {t.convince[replyIndex]}
    </motion.div>}</AnimatePresence>
    {accepted && <motion.div className="yes-note" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18 }}>
      <span>{t.acceptedCelebration}</span><span>{t.acceptedNote[0]}</span><span>{t.acceptedNote[1]}</span>
    </motion.div>}
    <motion.div className="holding-hands" aria-label={t.doodleAlt} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: .95, y: 0 }} viewport={{ once: true }}>
      <div className="doodle-person doodle-person--one"><span className="doodle-hat">✳</span><span className="doodle-face">•ᴗ•</span><span className="doodle-scarf" /></div>
      <span className="doodle-hands" aria-hidden="true">♡</span>
      <div className="doodle-person doodle-person--two"><span className="doodle-hat">✦</span><span className="doodle-face">•ᴗ•</span><span className="doodle-scarf" /></div>
    </motion.div>
  </div></section>
}

function LoveNote({ t }) {
  const [open, setOpen] = useState(false)
  return <section className="love-note-section" id="one-last-thing"><button className="love-note-toggle" type="button" aria-expanded={open} aria-controls="love-note-paper" onClick={() => setOpen(!open)}>
    <span className="love-note-envelope"><Heart size={18} fill="currentColor" /></span>
    <span className="love-note-label"><span>{t.noteToggleIntro}</span><strong>{open ? t.noteOpen : t.noteClosed}</strong></span>
    <span className="love-note-arrow">{open ? '−' : '+'}</span>
  </button>
    <AnimatePresence initial={false}>{open && <motion.div id="love-note-paper" className="love-note-paper" initial={{ opacity: 0, height: 0, y: -8 }}
      animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -5 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }}>
      <div className="paper-inner handwritten"><span className="paper-star">✳</span>
        {t.letter.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<span className="paper-sign">{t.signOff}</span>
      </div>
    </motion.div>}</AnimatePresence>
  </section>
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('winter-adventure-language') || 'mn' } catch { return 'mn' }
  })
  const t = translations[language] || translations.mn
  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.pageDescription)
    try { localStorage.setItem('winter-adventure-language', language) } catch { /* language choice still works without storage */ }
  }, [language, t])
  return <div className="site-shell" id="top" lang={language}><Snowfall />
    <AnimatePresence>{!entered && <Intro onOpen={() => setEntered(true)} language={language} onLanguageChange={setLanguage} t={t} />}</AnimatePresence>
    {entered && <motion.main className="main-story" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>
      <header className="site-header"><Brand t={t} /><div className="main-header-controls"><LanguagePicker language={language} onChange={setLanguage} label={t.language} /><a className="header-date" href="#the-day"><CalendarDays size={15} /> {t.headerDate} <ArrowUpRight size={14} /></a></div></header>
      <section className="hero" id="story-start"><div className="hero-inner"><div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> {t.heroEyebrow}</span>
        <h1>{t.heroTitle}</h1>
        <p className="hero-sub">{t.heroSub}</p>
        <div className="hero-location"><span className="pin"><MapPin size={17} /></span><span><small>{t.firstHello}</small><strong>{t.stops[0][3]}</strong></span></div>
        <a className="scroll-cue" href="#itinerary">{t.scrollCue} <ArrowDown size={14} /></a>
      </div><div className="hero-art"><div className="hero-picture-frame"><AdventureArt scene="walk" language={language} /></div>
        <div className="hero-stamp"><Snowflake size={18} /><span>{language === 'mn' ? <>ӨВЛИЙН<br />БЯЦХАН<br />ӨДӨР</> : <>ONE<br />SWEET<br />DAY</>}</span></div>
        <div className="hero-postcard">{language === 'mn' ? <>чамтай өнгөрөөх өдөр<br /><span>сайхан санагдаж байна ♡</span></> : <>a day with you<br /><span>sounds lovely ♡</span></>}</div>
        <div className="orbit-doodle" aria-hidden="true">✳ &nbsp; ♡</div>
      </div></div>
        <div className="hero-baseline"><span>{language === 'mn' ? 'ӨВӨЛ · 2026' : 'WINTER, 2026'}</span><span>{t.baselineMiddle}</span><span>{t.baselinePlace}</span></div>
      </section>
      <DateCard t={t} /><Timeline t={t} language={language} /><Reminders t={t} /><Answer t={t} /><LoveNote t={t} />
      <footer className="footer"><a href="#top" className="footer-star" aria-label={t.brandLabel}><Star size={18} /></a>
        <p>{t.footer}</p><span>{language === 'mn' ? '2026 ОНЫ 12 САРЫН 26' : 'DECEMBER 26, 2026'} <span className="footer-heart">♡</span></span>
      </footer>
    </motion.main>}
  </div>
}
