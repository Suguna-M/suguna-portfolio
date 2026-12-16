// Abstract, domain-specific SVG compositions for each project — no stock imagery.
const C = {
  ink: '#e9e1d2',
  inkSoft: '#c9c0af',
  muted: '#8a8376',
  line: 'rgba(233,225,210,0.12)',
  sage: '#9fae93',
  sageDeep: '#6e7c66',
  clay: '#b99a80',
  sand: '#cdbb98',
  slate: '#8d97a0',
  paper: '#2a2926',
}

function Ledgerly() {
  const bars = [48, 62, 55, 78, 70, 92, 84, 110, 98, 126, 118, 140]
  return (
    <svg viewBox="0 0 400 300" className="art__svg" aria-hidden="true">
      {[90, 140, 190, 240].map((y) => (
        <line key={y} x1="36" x2="364" y1={y} y2={y} stroke={C.line} strokeDasharray="2 5" />
      ))}
      {bars.map((h, i) => (
        <rect key={i} className="art__bar" x={44 + i * 27} y={250 - h} width="15" height={h} rx="3" fill={C.sage} opacity={i > 8 ? 0.7 : 0.22} style={{ transitionDelay: `${i * 25}ms` }} />
      ))}
      <path
        d="M51 205 C 90 196, 110 186, 140 178 S 200 150, 230 146 S 300 112, 357 96"
        fill="none"
        stroke={C.ink}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="357" cy="96" r="4" fill={C.ink} />
      <circle cx="357" cy="96" r="10" fill="none" stroke={C.ink} opacity="0.3" />
      <g transform="translate(36 34)">
        <rect width="132" height="44" rx="8" fill={C.paper} stroke={C.line} />
        <text x="12" y="17" fill={C.muted} fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="0.6">
          CASH POSITION
        </text>
        <text x="12" y="35" fill={C.ink} fontSize="15" fontFamily="Geist, sans-serif" fontWeight="500">
          ₹4.82 Cr
        </text>
        <text x="84" y="35" fill={C.sage} fontSize="10" fontFamily="Geist Mono, monospace">
          +12.4%
        </text>
      </g>
    </svg>
  )
}

function Kolam() {
  const dots = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) dots.push([95 + c * 42, 87 + r * 42, (r + c) % 2])
  return (
    <svg viewBox="0 0 400 300" className="art__svg" aria-hidden="true">
      <g className="art__spin" style={{ transformOrigin: '200px 150px' }}>
        <rect x="120" y="70" width="160" height="160" rx="40" fill="none" stroke={C.clay} opacity="0.35" transform="rotate(45 200 150)" />
        <rect x="145" y="95" width="110" height="110" rx="28" fill="none" stroke={C.clay} opacity="0.55" transform="rotate(45 200 150)" />
      </g>
      {dots.map(([x, y, odd], i) =>
        odd ? <circle key={`l${i}`} cx={x} cy={y} r="17" fill="none" stroke={C.inkSoft} strokeOpacity="0.28" /> : null,
      )}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill={C.ink} />
      ))}
      <g transform="translate(36 240)">
        {[C.ink, C.clay, C.sage, C.sand, C.slate].map((f, i) => (
          <rect key={f} x={i * 22} width="16" height="16" rx="4" fill={f} opacity="0.85" />
        ))}
        <text x="122" y="12" fill={C.muted} fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="0.6">
          TOKENS · 72 COMPONENTS
        </text>
      </g>
    </svg>
  )
}

function Margin() {
  const lines = [120, 132, 110, 128, 96, 124, 118, 130, 70]
  return (
    <svg viewBox="0 0 400 300" className="art__svg" aria-hidden="true">
      <g className="art__lift">
        <rect x="96" y="34" width="176" height="236" rx="6" fill={C.paper} stroke={C.line} />
        <text x="114" y="74" fill={C.ink} fontSize="22" fontStyle="italic" fontFamily="Instrument Serif, serif">
          Chapter Four
        </text>
        <rect x="114" y="132" width="140" height="11" rx="2" fill={C.sand} opacity="0.28" />
        {lines.map((w, i) => (
          <rect key={i} x="114" y={98 + i * 17} width={w + 10} height="3" rx="1.5" fill={C.inkSoft} opacity={i === 2 ? 0.8 : 0.32} />
        ))}
      </g>
      <path d="M262 137 C 290 137, 292 118, 304 112" fill="none" stroke={C.sand} strokeOpacity="0.7" strokeDasharray="2 4" />
      <g transform="translate(296 86)">
        <rect width="80" height="44" rx="8" fill={C.sand} opacity="0.92" />
        <rect x="10" y="13" width="52" height="3" rx="1.5" fill="#151514" opacity="0.5" />
        <rect x="10" y="22" width="40" height="3" rx="1.5" fill="#151514" opacity="0.5" />
        <rect x="10" y="31" width="58" height="3" rx="1.5" fill="#151514" opacity="0.5" />
      </g>
    </svg>
  )
}

function Thali() {
  const bowls = [C.clay, C.sage, C.sand, C.slate, C.clay, C.sage]
  return (
    <svg viewBox="0 0 400 300" className="art__svg" aria-hidden="true">
      <circle cx="200" cy="150" r="118" fill="none" stroke={C.line} />
      <circle cx="200" cy="150" r="104" fill={C.paper} stroke={C.slate} strokeOpacity="0.4" />
      <g className="art__spin" style={{ transformOrigin: '200px 150px' }}>
        {bowls.map((f, i) => {
          const a = (i / bowls.length) * Math.PI * 2 - Math.PI / 2
          const x = 200 + Math.cos(a) * 66
          const y = 150 + Math.sin(a) * 66
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="21" fill="#1b1b19" stroke={C.line} />
              <circle cx={x} cy={y} r="15" fill={f} opacity="0.6" />
            </g>
          )
        })}
      </g>
      <circle cx="200" cy="150" r="26" fill={C.ink} opacity="0.88" />
      <g transform="translate(36 34)">
        <rect width="98" height="28" rx="14" fill="none" stroke={C.line} />
        <circle cx="16" cy="14" r="4" fill={C.sage} />
        <text x="28" y="18" fill={C.inkSoft} fontSize="10" fontFamily="Geist Mono, monospace">
          LCP 1.4s
        </text>
      </g>
    </svg>
  )
}

function FoodBridge() {
  const donors = [92, 150, 208]
  const receivers = [100, 150, 200]
  return (
    <svg viewBox="0 0 400 300" className="art__svg" aria-hidden="true">
      {donors.map((y) => (
        <path key={`d${y}`} className="art__flow" d={`M84 ${y} C 140 ${y}, 150 150, 200 150`} fill="none" stroke={C.sage} strokeOpacity="0.55" strokeDasharray="3 6" />
      ))}
      {receivers.map((y) => (
        <path key={`r${y}`} className="art__flow" d={`M200 150 C 250 150, 262 ${y}, 316 ${y}`} fill="none" stroke={C.sand} strokeOpacity="0.5" strokeDasharray="3 6" />
      ))}

      {donors.map((y) => (
        <g key={`dn${y}`}>
          <circle cx="72" cy={y} r="13" fill={C.paper} stroke={C.line} />
          <circle cx="72" cy={y} r="4.5" fill={C.sage} />
        </g>
      ))}
      {receivers.map((y) => (
        <g key={`rn${y}`}>
          <rect x="316" y={y - 12} width="24" height="24" rx="7" fill={C.paper} stroke={C.line} />
          <rect x="323" y={y - 5} width="10" height="10" rx="2.5" fill={C.sand} opacity="0.85" />
        </g>
      ))}

      <g className="art__spin" style={{ transformOrigin: '200px 150px' }}>
        <circle cx="200" cy="150" r="46" fill="none" stroke={C.ink} strokeOpacity="0.14" strokeDasharray="2 6" />
      </g>
      <circle cx="200" cy="150" r="32" fill={C.paper} stroke={C.sage} strokeOpacity="0.5" />
      <text x="200" y="158" textAnchor="middle" fill={C.ink} fontSize="22" fontStyle="italic" fontFamily="Instrument Serif, serif">
        AI
      </text>

      <text x="72" y="248" textAnchor="middle" fill={C.muted} fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="0.8">
        DONORS
      </text>
      <text x="328" y="248" textAnchor="middle" fill={C.muted} fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="0.8">
        NGOs
      </text>

      <g transform="translate(36 30)">
        <rect width="150" height="28" rx="14" fill={C.paper} stroke={C.line} />
        <circle cx="16" cy="14" r="4" fill={C.sage} />
        <text x="28" y="18" fill={C.inkSoft} fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="0.4">
          SAFETY CHECK · PASSED
        </text>
      </g>
      <g transform="translate(266 262)">
        <rect width="98" height="24" rx="12" fill="none" stroke={C.line} />
        <text x="49" y="16" textAnchor="middle" fill={C.muted} fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="0.4">
          JWT · RBAC
        </text>
      </g>
    </svg>
  )
}

const ART = { foodbridge: FoodBridge, ledgerly: Ledgerly, kolam: Kolam, margin: Margin, thali: Thali }

export default function ProjectArt({ id }) {
  const Art = ART[id] ?? FoodBridge
  return <Art />
}
