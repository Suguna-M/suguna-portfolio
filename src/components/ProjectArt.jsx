// Domain-specific SVG composition for FoodBridge AI — matte studio palette.
const C = {
  ink: '#e9e1d2',
  inkSoft: '#c9c0af',
  muted: '#8a8376',
  line: 'rgba(233,225,210,0.12)',
  sage: '#9fae93',
  sand: '#cdbb98',
  paper: '#2a2926',
}

export default function ProjectArt() {
  const donors = [92, 150, 208]
  const receivers = [100, 150, 200]
  return (
    <svg viewBox="0 0 400 300" className="art__svg" aria-hidden="true">
      {donors.map((y) => (
        <path
          key={`d${y}`}
          className="art__flow"
          d={`M84 ${y} C 140 ${y}, 150 150, 200 150`}
          fill="none"
          stroke={C.sage}
          strokeOpacity="0.55"
          strokeDasharray="3 6"
        />
      ))}
      {receivers.map((y) => (
        <path
          key={`r${y}`}
          className="art__flow"
          d={`M200 150 C 250 150, 262 ${y}, 316 ${y}`}
          fill="none"
          stroke={C.sand}
          strokeOpacity="0.5"
          strokeDasharray="3 6"
        />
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
