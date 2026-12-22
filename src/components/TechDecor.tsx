import type { JSX } from 'preact';

type Anchor = 'start' | 'middle' | 'end';

const mono = (size: number, anchor: Anchor = 'start') => ({
  style: {
    fontFamily: "'Courier New', monospace",
    fontSize: `${size}px`,
    letterSpacing: '0.04em',
  },
  ...(anchor === 'start' ? {} : { 'text-anchor': anchor }),
});

const telemetryItems = [
  ['IP', '10.41.156.7/26'],
  ['MÁSCARA', '255.255.255.192'],
  ['GATEWAY', '10.41.156.1'],
  ['SUBRED', '10.41.156.64'],
  ['RTT', '12 ms'],
  ['JITTER', '1.8 ms'],
  ['PKT LOSS', '0.0 %'],
  ['HOPS', '07'],
  ['MTU', '1500'],
  ['TCP · TLS 1.3'],
  ['BITS', '01101001'],
  ['BGP', 'AS64512'],
  ['PING 1.1.1.1', '11 ms'],
  ['ORBITAL', 'TLE-2026'],
];

function TelemetryGroup() {
  return (
    <div class="telemetry__group">
      {telemetryItems.map(([label, value]) => (
        <span class="telemetry__item" key={label}>
          <b>{label}</b>
          {value ? <span>{value}</span> : null}
        </span>
      ))}
    </div>
  );
}

export function TelemetryTicker() {
  return (
    <div class="telemetry" aria-hidden="true">
      <div class="telemetry__track">
        <TelemetryGroup />
        <TelemetryGroup />
      </div>
    </div>
  );
}

function PacketDoodle() {
  const rows: Array<Array<[number, number, string]>> = [
    [
      [8, 26, 'Ver'],
      [34, 26, 'IHL'],
      [60, 38, 'DSCP'],
      [98, 16, 'ECN'],
      [114, 98, 'Longitud'],
    ],
    [
      [8, 102, 'ID'],
      [110, 24, 'Flags'],
      [134, 78, 'Offset'],
    ],
    [
      [8, 51, 'TTL'],
      [59, 51, 'Proto'],
      [110, 102, 'Csum'],
    ],
    [
      [8, 102, 'Origen'],
      [110, 102, 'Destino'],
    ],
  ];
  return (
    <svg viewBox="0 0 220 112" aria-hidden="true">
      <text x="8" y="10" {...mono(7)} fill="#6fe8ff">
        CABECERA IPv4
      </text>
      <text x="212" y="10" {...mono(6.2, 'end')} fill="#7f99af">
        20 BYTES
      </text>
      {rows.map((fields, rowIndex) => {
        const y = 17 + rowIndex * 22;
        return fields.map(([x, w, label], index) => {
          const isLast = rowIndex === 3;
          const accent = isLast ? (index === 0 ? '#6fe8ff' : '#c084fc') : '#6fe8ff';
          return (
            <g key={`${label}-${x}-${rowIndex}`}>
              <rect
                x={x}
                y={y}
                width={w}
                height={18}
                rx="2.5"
                fill={
                  isLast
                    ? index === 0
                      ? 'rgba(111,232,255,0.1)'
                      : 'rgba(168,85,247,0.1)'
                    : index % 2 === 0
                      ? 'rgba(111,232,255,0.08)'
                      : 'rgba(111,232,255,0.03)'
                }
                stroke={accent}
                strokeOpacity="0.3"
              />
              <text
                x={x + w / 2}
                y={y + 12}
                {...mono(6.4, 'middle')}
                fill={isLast ? (index === 0 ? '#9bf2ff' : '#d8b4fe') : '#9bb5c9'}
              >
                {label}
              </text>
            </g>
          );
        });
      })}
    </svg>
  );
}

function LatencyDoodle() {
  const points = [
    [12, 72],
    [24, 62],
    [36, 68],
    [48, 44],
    [60, 58],
    [72, 32],
    [84, 54],
    [96, 46],
    [108, 26],
    [120, 58],
    [132, 36],
    [144, 52],
    [156, 40],
    [168, 56],
    [180, 44],
    [192, 30],
    [204, 48],
  ];
  const line = points.map(([x, y]) => `${x},${y}`).join(' ');
  return (
    <svg viewBox="0 0 220 112" aria-hidden="true">
      <defs>
        <linearGradient id="latGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6fe8ff" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <g stroke="#6fe8ff" strokeOpacity="0.12">
        <path d="M8 26H212M8 48H212M8 70H212M8 92H212" />
      </g>
      <path d="M8 48H212" stroke="#c084fc" strokeOpacity="0.35" strokeDasharray="3 4" />
      <text x="206" y="44" {...mono(6, 'end')} fill="#d8b4fe">
        12 ms
      </text>
      <polyline points={line} fill="none" stroke="url(#latGrad)" strokeWidth="1.8" strokeLinejoin="round" />
      {points.map(([x, y], index) =>
        index % 3 === 0 ? <circle cx={x} cy={y} r="1.8" fill="#e9fbff" key={index} /> : null,
      )}
      <text x="8" y="10" {...mono(7)} fill="#6fe8ff">
        PING / RTT
      </text>
      <text x="8" y="107" {...mono(6.2)} fill="#7f99af">
        MIN 9 · AVG 12 · MAX 28 ms
      </text>
    </svg>
  );
}

function ComplexityDoodle() {
  return (
    <svg viewBox="0 0 220 112" aria-hidden="true">
      <g stroke="#6fe8ff" strokeOpacity="0.12">
        <path d="M22 20V94H208" />
        <path d="M22 38H208M22 56H208M22 74H208" />
        <path d="M68 20V94M114 20V94M160 20V94" />
      </g>
      <path d="M22 86H208" stroke="#78ffb8" strokeWidth="1.6" />
      <path d="M22 82C64 64 110 60 208 56" fill="none" stroke="#6fe8ff" strokeWidth="1.6" />
      <path d="M22 92L198 26" fill="none" stroke="#9bf2ff" strokeWidth="1.6" />
      <path d="M22 94Q112 92 166 18" fill="none" stroke="#e879f9" strokeWidth="1.7" />
      <text x="176" y="84" {...mono(6.2)} fill="#78ffb8">
        O(1)
      </text>
      <text x="150" y="64" {...mono(6.2)} fill="#6fe8ff">
        O(log n)
      </text>
      <text x="184" y="26" {...mono(6.2)} fill="#9bf2ff">
        O(n)
      </text>
      <text x="140" y="13" {...mono(6.2)} fill="#e879f9">
        O(n²)
      </text>
      <text x="8" y="10" {...mono(6.6)} fill="#6fe8ff">
        BIG-O / ALGORITMO
      </text>
    </svg>
  );
}

function BitsDoodle() {
  const rows: Array<[string, string, string]> = [
    ['A', '01101001', '#6fe8ff'],
    ['MASK', '11110000', '#c084fc'],
    ['XOR', '10011001', '#78ffb8'],
  ];
  return (
    <svg viewBox="0 0 220 112" aria-hidden="true">
      <g stroke="#6fe8ff" strokeOpacity="0.12">
        <path d="M8 22H212M8 50H212M8 78H212M8 100H212" />
      </g>
      {rows.map(([label, bits, color], rowIndex) => {
        const y = 28 + rowIndex * 28;
        return (
          <g key={label}>
            <text x="8" y={y + 13} {...mono(6.4)} fill={color}>
              {label}
            </text>
            {bits.split('').map((bit, index) => (
              <g key={index}>
                <rect
                  x={44 + index * 20}
                  y={y}
                  width="18"
                  height="18"
                  rx="3"
                  fill={bit === '1' ? `${color}2e` : 'rgba(255,255,255,0.02)'}
                  stroke={color}
                  strokeOpacity={bit === '1' ? '0.55' : '0.16'}
                />
                <text
                  x={53 + index * 20}
                  y={y + 12}
                  {...mono(7, 'middle')}
                  fill={bit === '1' ? color : '#5d7388'}
                >
                  {bit}
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <text x="110" y="108" {...mono(6.2, 'middle')} fill="#9bb5c9">
        0x69 ^ 0xF0 = 0x99
      </text>
    </svg>
  );
}

function AstroDoodle() {
  return (
    <svg viewBox="0 0 220 112" aria-hidden="true">
      <defs>
        <radialGradient id="astroPlanet" cx="34%" cy="32%" r="75%">
          <stop offset="0" stopColor="#d5faff" />
          <stop offset="0.4" stopColor="#6fe8ff" />
          <stop offset="0.75" stopColor="#3d5bd9" />
          <stop offset="1" stopColor="#0a1230" />
        </radialGradient>
      </defs>
      <circle cx="158" cy="54" r="18" fill="url(#astroPlanet)" stroke="#b9f5ff" strokeOpacity="0.5" />
      <path d="M128 68 C 138 44, 172 30, 194 34" fill="none" stroke="#c084fc" strokeOpacity="0.75" strokeWidth="1.6" />
      <path d="M176 34 C 190 42, 188 60, 172 72" fill="none" stroke="#c084fc" strokeOpacity="0.4" strokeWidth="1.2" />
      <ellipse
        cx="158"
        cy="54"
        rx="58"
        ry="18"
        transform="rotate(-18 158 54)"
        fill="none"
        stroke="#6fe8ff"
        strokeOpacity="0.28"
        strokeDasharray="4 5"
      />
      <g stroke="#9bf2ff" strokeOpacity="0.45">
        <path d="M12 26L34 14L52 32L30 48L64 54" />
      </g>
      {[
        [12, 26],
        [34, 14],
        [52, 32],
        [30, 48],
        [64, 54],
      ].map(([x, y], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r="2.4" fill="#e9fbff" />
          <circle cx={x} cy={y} r="6" fill="none" stroke="#6fe8ff" strokeOpacity="0.25" />
        </g>
      ))}
      <g fill="none" stroke="#6fe8ff" strokeOpacity="0.55" strokeWidth="1.4">
        <path d="M24 102L58 78M54 74L66 82M50 86L62 94" />
        <path d="M36 94C46 88 54 88 60 90" strokeDasharray="2 3" />
        <path d="M80 84C92 74 100 70 110 68" strokeDasharray="3 4" />
      </g>
      <text x="8" y="10" {...mono(7)} fill="#6fe8ff">
        OBJ-07 / CONSTELACIÓN
      </text>
      <text x="8" y="107" {...mono(6.2)} fill="#7f99af">
        AZ 214° · EL 38° · MAG +1.4
      </text>
    </svg>
  );
}

const doodleArt: Record<DoodleKind, () => JSX.Element> = {
  packet: PacketDoodle,
  latency: LatencyDoodle,
  complexity: ComplexityDoodle,
  bits: BitsDoodle,
  astro: AstroDoodle,
};

export type DoodleKind = 'packet' | 'latency' | 'complexity' | 'bits' | 'astro';

export function Doodle({ kind, class: className }: { kind: DoodleKind; class?: string }) {
  const Art = doodleArt[kind];
  return (
    <div class={className} aria-hidden="true">
      <Art />
    </div>
  );
}

export function BackgroundDoodles() {
  return (
    <div class="bg-doodles" aria-hidden="true">
      <Doodle kind="packet" class="bg-doodle-item bg-doodle-item--packet" />
      <Doodle kind="astro" class="bg-doodle-item bg-doodle-item--astro" />
      <Doodle kind="complexity" class="bg-doodle-item bg-doodle-item--complexity" />
      <Doodle kind="bits" class="bg-doodle-item bg-doodle-item--bits" />
      <Doodle kind="latency" class="bg-doodle-item bg-doodle-item--latency" />
    </div>
  );
}
