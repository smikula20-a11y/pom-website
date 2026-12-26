/**
 * Gezeichnete Bilder zu „Zehn Minuten“ (Stefan 26.12.2026: „aufpolieren“): eine Zeituhr und zu jedem
 * Satz ein Gegenstand aus der Praxis. Alles Schmuck, der Inhalt steht im Text daneben.
 */

const MITTE = 200
const SCHEIBE = 109
const MINUTEN_AM_BLATT = 30

/** Punkt am Zifferblatt: 0 Minuten oben, im Uhrzeigersinn, ganze Runde = 30 Minuten. */
function punkt(minute: number, abstand: number): [x: number, y: number] {
  const winkel = (minute / MINUTEN_AM_BLATT) * 2 * Math.PI
  return [
    Math.round((MITTE + abstand * Math.sin(winkel)) * 10) / 10,
    Math.round((MITTE - abstand * Math.cos(winkel)) * 10) / 10,
  ]
}

/** Zeituhr mit 30 Minuten: hell die Behandlung, dunkel die letzten zehn für die Heimübungen. */
export function Zeituhr({ heimuebungen }: { heimuebungen: number }) {
  const [x, y] = punkt(MINUTEN_AM_BLATT - heimuebungen / 2, SCHEIBE * 0.6)
  return (
    <svg className="uhr" viewBox="0 0 400 420" aria-hidden="true">
      <defs>
        <linearGradient id="uhr-rand" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.55" stopColor="#f6f8ee" />
          <stop offset="1" stopColor="#dfe6cc" />
        </linearGradient>
        <radialGradient id="uhr-blatt" cx="0.42" cy="0.34" r="0.8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#f0f3e4" />
        </radialGradient>
        <linearGradient id="uhr-hell" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#dcf08f" />
          <stop offset="1" stopColor="#b4d64e" />
        </linearGradient>
        <linearGradient id="uhr-dunkel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#39422a" />
          <stop offset="1" stopColor="#12160b" />
        </linearGradient>
        <radialGradient id="uhr-knopf" cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#d3dabf" />
        </radialGradient>
        <filter id="uhr-weich" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="uhr-knapp" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <ellipse cx="200" cy="392" rx="140" ry="15" fill="#35480c" opacity="0.42" filter="url(#uhr-weich)" />
      <rect x="28" y="38" width="344" height="350" rx="86" fill="#c3cda5" />
      <rect x="28" y="28" width="344" height="344" rx="86" fill="url(#uhr-rand)" />
      <rect x="29.5" y="29.5" width="341" height="341" rx="84.5" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="200" cy="203" r="156" fill="#5c7a14" opacity="0.2" filter="url(#uhr-knapp)" />
      <circle cx="200" cy="200" r="154" fill="url(#uhr-blatt)" />
      {Array.from({ length: MINUTEN_AM_BLATT }, (_, minute) => {
        const gross = minute % 5 === 0
        const [x1, y1] = punkt(minute, SCHEIBE + 5)
        const [x2, y2] = punkt(minute, SCHEIBE + (gross ? 13 : 9))
        return (
          <path
            key={minute}
            d={`M${x1} ${y1}L${x2} ${y2}`}
            stroke="#39422a"
            strokeWidth={gross ? 3 : 1.6}
            strokeLinecap="round"
            opacity={gross ? 0.9 : 0.4}
          />
        )
      })}
      {[0, 5, 10, 15, 20, 25].map((minute) => {
        const [zx, zy] = punkt(minute, SCHEIBE + 30)
        return (
          <text key={minute} x={zx} y={zy + 6} textAnchor="middle" className="uhr-zahl">
            {minute}
          </text>
        )
      })}
      <circle cx="200" cy="203" r={SCHEIBE} fill="#3d5207" opacity="0.35" filter="url(#uhr-knapp)" />
      <circle cx="200" cy="200" r={SCHEIBE} fill="url(#uhr-hell)" />
      <circle
        className="uhr-zehn"
        cx="200"
        cy="200"
        r={SCHEIBE / 2}
        fill="none"
        stroke="url(#uhr-dunkel)"
        strokeWidth={SCHEIBE}
        pathLength={MINUTEN_AM_BLATT}
        strokeDasharray={`${heimuebungen} ${MINUTEN_AM_BLATT}`}
        transform={`rotate(${((MINUTEN_AM_BLATT - heimuebungen) / MINUTEN_AM_BLATT) * 360 - 90} 200 200)`}
      />
      <g className="uhr-text">
        <text x={x} y={y + 9} textAnchor="middle">
          {heimuebungen}
        </text>
        <text x={x} y={y + 28} textAnchor="middle" className="klein">
          Minuten
        </text>
      </g>
      <path d="M200 200L200 99" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="200" cy="204" r="21" fill="#2a3809" opacity="0.4" filter="url(#uhr-knapp)" />
      <circle cx="200" cy="200" r="20" fill="url(#uhr-knopf)" />
      <circle cx="200" cy="200" r="7.5" fill="#c9d2b2" />
    </svg>
  )
}

/** Zerknitterter Zettel mit Strichmännchen, wie er in der Sporttasche liegt. */
export function Zettel() {
  return (
    <svg viewBox="0 0 260 180" aria-hidden="true">
      <defs>
        <linearGradient id="zettel-papier" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffef8" />
          <stop offset="1" stopColor="#f1eedd" />
        </linearGradient>
        <filter id="zettel-schatten" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#2f3d0a" floodOpacity="0.3" />
        </filter>
        <clipPath id="zettel-form">
          <path d="M37 22l52-4 61 3 73-5 4 61-3 58 5 64-88 4-99-3 1-59-5-57z" />
        </clipPath>
      </defs>
      <g transform="rotate(7 130 100)">
        <g filter="url(#zettel-schatten)">
          <path d="M37 22l52-4 61 3 73-5 4 61-3 58 5 64-88 4-99-3 1-59-5-57z" fill="url(#zettel-papier)" />
        </g>
        <g clipPath="url(#zettel-form)">
          <path d="M37 22l52-4 26 63-83-2z" fill="#fff" opacity="0.75" />
          <path d="M89 18l61 3-35 60z" fill="#8a8660" opacity="0.1" />
          <path d="M150 21l73-5 4 61-112 4z" fill="#8a8660" opacity="0.045" />
          <path d="M115 81l112-4-3 58-62 2z" fill="#fff" opacity="0.6" />
          <path d="M115 81l47 56-125-4-5-54z" fill="#8a8660" opacity="0.07" />
          <path d="M162 137l62-2 5 64-88 4z" fill="#8a8660" opacity="0.12" />
          <path d="M32 79l83 2 112-4M115 81l47 56 62-2M89 18l26 63-79 52M150 21l-35 60" fill="none" stroke="#a5a07c" strokeWidth="0.8" opacity="0.6" />
          <circle cx="205" cy="38" r="25" fill="none" stroke="#9b6b36" strokeWidth="3.4" opacity="0.24" strokeDasharray="118 12 20 7" />
        </g>
        <g fill="none" stroke="#2f4a8c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 38c10-1.5 21-1 33-1.5 9 .3 19-.6 28 0M56 44.5c7-.8 16 .3 24-.6" />
          <circle cx="60" cy="89" r="6.5" />
          <path d="M66 91c10-3 18-13 27-20l14 5c3 6 3 13 4 20M93 71c6 6 9 16 10 25l9 .2M68 96l20 .3" />
          <path d="M48 99c23-1 46 .6 72-.4" strokeWidth="1.7" />
          <path d="M84 60c3-5 12-6 16-1M100 59l.6-6M100 59l-6-.4" strokeWidth="1.9" />
          <path d="M139 72c6-3 11 2 5 6 7 1 6 9-5 8M155 74l10 11M165 74l-10 11M174 75l4-3v15M190 72c-8 0-7 15 0 15s8-15 0-15" />
          <circle cx="66" cy="119" r="6.5" />
          <path d="M67 126c1 7-3 12-8 17l17 1-4 15M69 131l18-1" />
          <path d="M49 161c14-1 30 .4 44-.3" strokeWidth="1.7" />
          <path d="M113 126c7-1 8 5 1 10l-3 3h12M129 129l9 9M138 129l-9 9M147 129c6-5 11 0 7 4-3 4-6 5-8 7h12" />
          <path d="M113 152c12-1 27 1 41-.6" strokeWidth="1.9" />
        </g>
      </g>
    </svg>
  )
}

/** Eine Woche: drei Tage geübt, danach nichts mehr. */
export function Woche() {
  return (
    <div className="zm-woche">
      {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((tag, i) => (
        <span className={i < 3 ? 'da' : undefined} key={tag}>
          <i>
            <svg viewBox="0 0 16 16">
              <path d="M3 8.5l3.4 3.4L13 4.6" />
            </svg>
          </i>
          {tag}
        </span>
      ))}
    </div>
  )
}

/** Terminkarte: alle Termine abgehakt, danach ist Schluss. */
export function Terminkarte() {
  return (
    <div className="zm-karte">
      <b>Deine Termine</b>
      <ul>
        {[1, 2, 3, 4, 5, 6].map((nr) => (
          <li key={nr}>
            <svg viewBox="0 0 16 16">
              <path d="M3 8.5l3.4 3.4L13 4.6" />
            </svg>
            {nr}. Termin
          </li>
        ))}
      </ul>
      <u>Letzter Termin</u>
    </div>
  )
}
