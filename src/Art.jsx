import { motion } from 'framer-motion'

export function EnvelopeArt({ open = false, language = 'en' }) {
  return (
    <motion.svg className="envelope-art" viewBox="0 0 230 184" role="img" aria-label={language === 'mn' ? (open ? 'Нээсэн өвлийн урилга' : 'Битүүмжилсэн бяцхан урилга') : (open ? 'An opened winter invitation' : 'A little sealed invitation')}>
      <defs>
        <filter id="envelope-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#8f6872" floodOpacity=".15" />
        </filter>
      </defs>
      <motion.rect x="42" y={open ? 14 : 48} width="146" height="112" rx="9" fill="#fffdf9" stroke="#d9c7bb" strokeWidth="1.5" filter="url(#envelope-shadow)"
        animate={{ y: open ? -7 : 40 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }} />
      <motion.path d="M43 57 115 111l72-54" fill="none" stroke="#e5d3ca" strokeWidth="1.4"
        animate={{ opacity: open ? .45 : 1 }} />
      <path d="M39 73 112 126a5 5 0 0 0 6 0l73-53v60a10 10 0 0 1-10 10H49a10 10 0 0 1-10-10Z" fill="#f3e2e2" stroke="#dec8c7" strokeWidth="1.4" />
      <motion.path d="M40 73 108 25a12 12 0 0 1 14 0l68 48-68 54a5 5 0 0 1-6 0Z" fill="#f8ebeb" stroke="#dfc9c9" strokeWidth="1.4"
        animate={{ d: open ? 'M40 73 108 25a12 12 0 0 1 14 0l68 48-68 54a5 5 0 0 1-6 0Z' : undefined }}
        style={{ transformOrigin: 'center 73px' }} />
      <g transform="translate(115 88)">
        <circle r="18" fill="#c77f8a" />
        <path d="M0 8s-10-6-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2C10 2 0 8 0 8Z" fill="#fff9f4" />
      </g>
      <path d="M26 39c3-9 2-14-2-18m186 40c4-8 4-13 1-18M29 129c5-5 8-9 8-15m152 14c5-4 8-9 8-15" fill="none" stroke="#c8aeb0" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="2 5" />
      <path d="m29 79 2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm166-43 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#d6af80" />
      <g fill="#a9c6d3"><circle cx="48" cy="28" r="2.4" /><circle cx="183" cy="28" r="2" /><circle cx="194" cy="125" r="2.2" /><circle cx="30" cy="106" r="1.8" /></g>
    </motion.svg>
  )
}

function Scene({ kind, language }) {
  return (
    <svg className="scene-art" viewBox="0 0 440 280" role="img" aria-label={kind.alt[language]}>
      <defs>
        <linearGradient id={'sky-' + kind.id} x2="0" y2="1"><stop stopColor={kind.sky} /><stop offset="1" stopColor="#fff9f4" /></linearGradient>
        <radialGradient id={'glow-' + kind.id}><stop stopColor="#fff3cf" stopOpacity=".9" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></radialGradient>
        <filter id={'soft-' + kind.id} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12" /></filter>
      </defs>
      <rect width="440" height="280" rx="19" fill={'url(#sky-' + kind.id + ')'} />
      <circle cx="344" cy="62" r="76" fill={'url(#glow-' + kind.id + ')'} />
      <g fill="#fff" opacity=".8"><circle cx="55" cy="40" r="3" /><circle cx="107" cy="71" r="2" /><circle cx="222" cy="37" r="2.5" /><circle cx="390" cy="108" r="2" /><circle cx="294" cy="136" r="2.5" /></g>
      {kind.id === 'meeting' && <g>
        <path d="M0 207q100-37 202 0t238-3v76H0Z" fill="#fffdf9" />
        <path d="M46 73h5v157h-5zM48 82h93v48H48z" fill="#d9969d" />
        <path d="M58 92h72v28H58z" fill="#fffaf4" /><path d="M68 102h50" stroke="#b16c78" strokeWidth="3" strokeLinecap="round" /><text x="94" y="115" textAnchor="middle" fill="#7d5760" fontSize="8" fontFamily="Georgia">{language === 'mn' ? 'БУУДАЛ' : 'BUS STOP'}</text>
        <g transform="translate(215 159)"><circle r="21" fill="#e4af8b" /><path d="M-21-4q21-30 42 0v8h-42Z" fill="#b97784" /><path d="M-32 58q1-40 32-40t32 40" fill="#a8c7cf" /><path d="M-30 29q30 17 60 0" fill="none" stroke="#fff5e9" strokeWidth="8" strokeLinecap="round" /></g>
        <g transform="translate(312 174)"><circle r="19" fill="#e7c5a8" /><path d="M-19-5q20-29 38 0v8h-38Z" fill="#91aab8" /><path d="M-29 52q0-35 29-35t29 35" fill="#d39096" /><path d="M-26 25q27 16 53 0" fill="none" stroke="#f8ebdf" strokeWidth="8" strokeLinecap="round" /></g>
        <path d="m260 122 4 8 9 1-7 6 2 8-8-5-8 5 2-8-7-6 9-1z" fill="#fff0c8" />
      </g>}
      {kind.id === 'walk' && <g>
        <path d="m40 216 112-144 98 144Zm137 0 101-117 123 117Z" fill="#96b4bf" opacity=".85" />
        <path d="m119 115 33-43 31 44-17-8-13 12-15-11Zm83 64 39-45 38 45-19-8-18 14-17-12Z" fill="#fffdf9" />
        <path d="M0 214q112-52 222 0t218-2v68H0Z" fill="#fffefa" />
        {[28, 79, 360, 403].map((x, i) => <g key={x} transform={'translate(' + x + ' ' + (i % 2 ? 24 : 8) + ')'}><path d="M18 135 36 68l18 67Zm18-59 14-49 14 49Z" fill="#7d9d98" /><rect x="34" y="131" width="5" height="39" rx="2" fill="#a88a76" /><circle cx="22" cy="78" r="8" fill="#fff" /></g>)}
        <path d="M182 233q48-42 94 0" fill="none" stroke="#dbc8bd" strokeWidth="2" strokeDasharray="4 9" />
      </g>}
      {kind.id === 'sled' && <g>
        <path d="M0 194q120-14 220-57t220-38v181H0Z" fill="#c5d9df" /><path d="M0 225q125-11 228-46t212-35v136H0Z" fill="#fffdfa" />
        <g transform="rotate(-14 233 164)"><path d="M151 189q46-7 111 3l30 10" fill="none" stroke="#bc7281" strokeWidth="8" strokeLinecap="round" /><path d="M153 204q66 17 137-2" fill="none" stroke="#946d75" strokeWidth="3" strokeLinecap="round" /><circle cx="193" cy="142" r="18" fill="#e5b992" /><path d="M176 139q15-27 34-8l4 11h-39z" fill="#d17f8c" /><path d="M181 162q34-8 48 18l-26 17q-25-11-22-35" fill="#a9c9d0" /><circle cx="244" cy="145" r="16" fill="#e8c4a4" /><path d="M228 143q13-24 31-7l2 12h-32z" fill="#859faf" /><path d="M230 164q28-3 37 15l-24 14q-23-7-13-29" fill="#e3a2a3" /></g>
        <g fill="#fff"><circle cx="83" cy="103" r="3" /><circle cx="117" cy="76" r="2" /><circle cx="325" cy="53" r="3" /><circle cx="365" cy="114" r="2" /></g>
      </g>}
      {kind.id === 'cocoa' && <g>
        <ellipse cx="218" cy="228" rx="153" ry="17" fill="#e4d4ce" opacity=".65" />
        <path d="M110 123h119v85a17 17 0 0 1-17 17h-85a17 17 0 0 1-17-17z" fill="#db9ba0" stroke="#fff8f1" strokeWidth="5" />
        <path d="M230 140h20a24 24 0 0 1 0 47h-21" fill="none" stroke="#c8888f" strokeWidth="11" />
        <path d="M112 141h115" stroke="#74505a" strokeWidth="9" /><path d="M133 132q-12-21 4-35t1-22m45 57q-10-24 7-38t1-25" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
        <g fill="#fffdf8" stroke="#e8d9cb" strokeWidth="1.5"><rect x="136" y="130" width="27" height="13" rx="6" transform="rotate(-13 136 130)" /><rect x="178" y="132" width="26" height="13" rx="6" transform="rotate(15 178 132)" /></g>
        <path d="M308 196h46a9 9 0 0 1 9 9v12h-64v-12a9 9 0 0 1 9-9" fill="#a5bfbd" stroke="#fff8f1" strokeWidth="3" />
        <path d="M352 203h10a13 13 0 0 1 0 25h-13" fill="none" stroke="#91aaa8" strokeWidth="6" />
        <path d="m290 105 3 8 9 1-7 6 2 8-7-5-8 5 2-8-7-6 9-1Zm73-47 2 6 7 1-5 4 2 6-6-4-6 4 2-6-5-4 7-1z" fill="#c9818d" />
        <path d="M300 165q-10-18 3-28t2-20m47 24q-8-17 5-26t1-17" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </g>}
      {kind.id === 'food' && <g>
        <path d="M0 208h440v72H0z" fill="#f4e4dc" /><path d="M0 221q102-30 220 0t220-2v61H0Z" fill="#dac0b1" />
        <path d="M80 116 91 39m259 77-11-77" stroke="#94767b" strokeWidth="2" /><path d="M60 41h62l-9 24H69zM320 41h62l-9 24h-44z" fill="#ffe5b3" />
        <ellipse cx="220" cy="196" rx="119" ry="24" fill="#fffaf3" stroke="#d1b5a5" strokeWidth="3" /><ellipse cx="220" cy="193" rx="73" ry="13" fill="#e6b8aa" /><path d="M182 189q9-20 19 0 9-18 19 0 13-17 23 1" fill="none" stroke="#fff5db" strokeWidth="5" strokeLinecap="round" />
        <path d="M179 118h81v57h-81z" fill="#fffaf5" stroke="#d9beb2" strokeWidth="3" /><path d="M189 131h61v37h-61z" fill="#f7e5e0" /><path d="M207 150h23" stroke="#d58d8b" strokeWidth="4" strokeLinecap="round" />
        <path d="M178 174v53m82-53v53" stroke="#9d7774" strokeWidth="6" strokeLinecap="round" />
        <path d="M107 110q10-19 18 0t17 0m156 5q9-18 16 0t16 0" fill="none" stroke="#d8a2a2" strokeWidth="2" />
      </g>}
      {kind.id === 'gallery' && <g>
        <path d="M0 0h440v280H0z" fill="#f2e6df" /><path d="M25 22h390v236H25z" fill="#fff9f2" stroke="#dfcec4" strokeWidth="8" /><path d="m25 119 195-64 195 64v139H25z" fill="#e9d7cc" />
        <path d="M68 48h70v69H68zm119-9h71v66h-71zm119 9h70v69h-70z" fill="#fffaf5" stroke="#be9786" strokeWidth="6" />
        <path d="M78 101q25-39 50-6l-8 14H83zm119-17q31-34 55 0v12h-55zm118 17q27-41 51-6l-7 14h-44z" fill="#afc4c4" />
        <path d="M77 107h50m70-11h60m56 11h51" stroke="#d4ac91" strokeWidth="3" />
        <path d="M145 244v-69q0-17 18-17t18 17v69m93 0v-63q0-16 17-16t17 16v63" fill="#8298a1" />
        <circle cx="163" cy="149" r="12" fill="#dfb69a" /><circle cx="291" cy="154" r="12" fill="#e6c2a3" />
        <path d="M155 169q8-9 17 0m112 0q8-9 17 0" fill="none" stroke="#fff7ef" strokeWidth="8" strokeLinecap="round" />
      </g>}
      <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8"><path d="M30 159v9m-4-5h8M394 159v9m-4-5h8" /></g>
    </svg>
  )
}

const scenes = {
  meeting: { id: 'meeting', alt: { en: 'Two friends meeting beside a little snowy bus stop.', mn: 'Цастай автобусны буудлын дэргэд уулзаж буй хоёр хүн.' }, sky: '#d9e9eb' },
  walk: { id: 'walk', alt: { en: 'A quiet snow walk among the mountains and pines.', mn: 'Уул, нарс моддын дунд цасаар алхаж буй тайван дүр зураг.' }, sky: '#c6dce4' },
  sled: { id: 'sled', alt: { en: 'A playful sled ride down a soft snowy hill.', mn: 'Зөөлөн цастай налуугаар чаргаар гулгаж буй хөгжилтэй дүр зураг.' }, sky: '#d5e4eb' },
  cocoa: { id: 'cocoa', alt: { en: 'Hot cocoa with marshmallows on a snowy afternoon.', mn: 'Цастай өдрийн халуун шоколад, маршмеллоу.' }, sky: '#f2dedd' },
  food: { id: 'food', alt: { en: 'A warm little dinner table for two.', mn: 'Хоёр хүний дулаахан жижигхэн хоолны ширээ.' }, sky: '#f2ded1' },
  gallery: { id: 'gallery', alt: { en: 'A softly lit art gallery with paintings and visitors.', mn: 'Зураг, үзэгчидтэй намуухан гэрэлтсэн урлагийн галерей.' }, sky: '#e8dbd3' },
}

export function AdventureArt({ scene, language = 'en' }) { return <Scene kind={scenes[scene]} language={language} /> }
