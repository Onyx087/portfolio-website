export default function ProjectSchematics({ id }) {
  if (id === 'neuroflex') {
    // Plantar pressure distribution & IoT sensor schematic
    return (
      <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="grid-nf" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="var(--border)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="150" fill="url(#grid-nf)" />

        {/* Stylized footbed silhouette */}
        <path
          d="M 78 52 C 78 30, 128 24, 168 35 C 206 46, 232 40, 266 48 C 288 53, 296 76, 282 96 C 266 118, 224 114, 186 105 C 148 96, 114 114, 88 104 C 72 96, 78 72, 78 52 Z"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1.4"
        />

        {/* Pressure contour rings */}
        <ellipse cx="116" cy="70" rx="22" ry="18" fill="var(--signal-soft)" stroke="var(--signal)" strokeWidth="1.2" strokeDasharray="3 2" />
        <ellipse cx="116" cy="70" rx="10" ry="8" fill="var(--signal)" fillOpacity="0.25" />

        <ellipse cx="242" cy="73" rx="24" ry="17" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 2" />
        <ellipse cx="242" cy="73" rx="11" ry="8" fill="var(--accent)" fillOpacity="0.28" />

        {/* IoT Sensor Nodes & trace */}
        <polyline
          points="116,70 165,64 205,78 242,73"
          fill="none"
          stroke="var(--ink-muted)"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        {[
          { x: 116, y: 70, label: 'S1: HEEL' },
          { x: 165, y: 64, label: 'S2: ARCH' },
          { x: 242, y: 73, label: 'S3: META' },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="3.5" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.4" />
            <text
              x={n.x}
              y={n.y - 9}
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="7.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* Technical callouts */}
        <text x="14" y="20" fill="var(--ink-subtle)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          FIG 01 // PLANTAR LOAD TELEMETRY
        </text>
        <text x="14" y="138" fill="var(--accent)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          NIGEL CROSS 7-STAGE · BLE STREAM
        </text>
        <text x="346" y="138" textAnchor="end" fill="var(--ink-subtle)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          CAD 1:1
        </text>
      </svg>
    );
  }

  if (id === 'mycowave') {
    // Acoustic attenuation & cellular mycelium panel geometry
    return (
      <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="grid-mw" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="var(--border)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="150" fill="url(#grid-mw)" />

        {/* Cross-section of modular acoustic panel */}
        <polygon
          points="155,34 185,34 198,58 214,58 228,34 258,34 272,58 288,58 302,34 316,34 316,112 155,112"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.3"
        />

        {/* Porous mycelium micro-cells */}
        {[
          [175, 86, 4], [194, 76, 5], [214, 92, 4.5], [238, 82, 5.5],
          [260, 94, 4], [282, 78, 5], [298, 92, 4], [248, 62, 3.5],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="var(--accent)" strokeWidth="0.9" opacity="0.7" />
        ))}

        {/* Incident vs Attenuated Acoustic Wave */}
        <path
          d="M 28 73 Q 44 40, 60 73 T 92 73 T 124 73 T 148 73"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.6"
        />
        <path
          d="M 158 73 Q 170 67, 182 73 T 206 73 T 230 73"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />

        <line x1="155" y1="26" x2="155" y2="118" stroke="var(--ink-subtle)" strokeWidth="0.8" strokeDasharray="2 2" />

        <text x="14" y="20" fill="var(--ink-subtle)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          FIG 02 // ACOUSTIC ATTENUATION PROFILE
        </text>
        <text x="28" y="108" fill="var(--signal)" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
          INCIDENT WAVE
        </text>
        <text x="14" y="138" fill="var(--accent)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          MYCELIUM BIO-MATRIX · ZERO VOC
        </text>
      </svg>
    );
  }

  if (id === 'asean-dse') {
    // Analytical trend & regional comparison chart
    const bars = [
      { x: 46, h: 42, active: false },
      { x: 78, h: 58, active: false },
      { x: 110, h: 50, active: false },
      { x: 142, h: 74, active: true },
      { x: 174, h: 64, active: false },
      { x: 206, h: 82, active: true },
      { x: 238, h: 70, active: false },
      { x: 270, h: 88, active: true },
    ];
    return (
      <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="grid-dse" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="var(--border)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="150" fill="url(#grid-dse)" />

        {/* Axes */}
        <line x1="36" y1="30" x2="36" y2="114" stroke="var(--ink-muted)" strokeWidth="1" />
        <line x1="36" y1="114" x2="320" y2="114" stroke="var(--ink-muted)" strokeWidth="1" />

        {bars.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={114 - b.h}
            width="18"
            height={b.h}
            fill={b.active ? 'var(--accent)' : 'var(--bg-muted)'}
            stroke={b.active ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1"
          />
        ))}

        {/* Regression trendline */}
        <polyline
          points="55,74 87,64 119,60 151,48 183,45 215,38 247,36 279,28"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.6"
        />
        <circle cx="279" cy="28" r="3.5" fill="var(--signal)" />

        <text x="14" y="20" fill="var(--ink-subtle)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          FIG 03 // MULTI-INDICATOR MODELING
        </text>
        <text x="292" y="24" fill="var(--signal)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          #4 NATL
        </text>
        <text x="14" y="138" fill="var(--accent)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          ASEAN DSE 2025 · SAP ANALYTICS
        </text>
      </svg>
    );
  }

  // operations-research: Linear Programming feasible region polytope
  return (
    <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
      <defs>
        <pattern id="grid-or" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="var(--border)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="360" height="150" fill="url(#grid-or)" />

      {/* Axes */}
      <line x1="48" y1="26" x2="48" y2="116" stroke="var(--ink-muted)" strokeWidth="1" />
      <line x1="48" y1="116" x2="310" y2="116" stroke="var(--ink-muted)" strokeWidth="1" />

      {/* Feasible Region Polytope */}
      <polygon
        points="48,116 48,54 134,42 210,72 232,116"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.4"
      />

      {/* Constraint lines */}
      <line x1="48" y1="56" x2="275" y2="28" stroke="var(--ink-subtle)" strokeWidth="0.9" strokeDasharray="3 2" />
      <line x1="100" y1="26" x2="255" y2="124" stroke="var(--ink-subtle)" strokeWidth="0.9" strokeDasharray="3 2" />

      {/* Objective Z gradient */}
      <line x1="90" y1="95" x2="134" y2="42" stroke="var(--signal)" strokeWidth="1.5" />
      <circle cx="134" cy="42" r="4" fill="var(--signal)" />
      <text x="142" y="39" fill="var(--signal)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        Z* OPTIMAL (x1, x2)
      </text>

      <text x="14" y="20" fill="var(--ink-subtle)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        FIG 04 // LP &amp; GOAL FEASIBLE REGION
      </text>
      <text x="14" y="138" fill="var(--accent)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        PYTHON · SCIPY · PULP SIMPLEX
      </text>
    </svg>
  );
}
