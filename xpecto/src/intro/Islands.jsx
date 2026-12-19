const MAIN =
  "M470 470 C460 400 540 340 640 330 C710 300 820 270 900 310 C980 330 1090 340 1120 410 C1160 460 1130 540 1050 570 C980 620 860 640 760 620 C660 605 530 600 490 540 C475 520 470 495 470 470 Z";

const SMALL =
  "M-100 0 C-100 -45 -50 -65 0 -62 C55 -68 105 -35 100 8 C98 50 45 68 -5 62 C-60 66 -100 40 -100 0 Z";

function Palm({ x, y, s = 1, flip = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      <g className="palm" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 0 C4 -28 2 -55 14 -80" stroke="#8a5a2b" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M-2 0 C2 -28 0 -55 12 -80" stroke="#b9854a" strokeWidth="3" strokeLinecap="round" fill="none" />
        <g transform="translate(14 -80)">
          {[-10, 20, 110, 160, 195].map((a) => (
            <ellipse key={`d${a}`} cx="30" cy="0" rx="32" ry="8" fill="#2f8a24" transform={`rotate(${a})`} />
          ))}
          {[-35, 0, 40, 140, 180, 215].map((a) => (
            <ellipse key={a} cx="30" cy="0" rx="32" ry="8" fill="#43a52f" transform={`rotate(${a})`} />
          ))}
          <circle cx="-4" cy="7" r="5" fill="#6b4220" />
          <circle cx="5" cy="9" r="5" fill="#7a4d26" />
        </g>
      </g>
    </g>
  );
}

function SmallIsland({ x, y, s = 1, flip = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      <ellipse rx="215" ry="145" fill="url(#shallow)" />
      <g className="foam">
        <path d={SMALL} transform="scale(1.12)" fill="#fff" fillOpacity=".55" stroke="#fff" strokeWidth="6" />
      </g>
      <path d={SMALL} transform="translate(0 12)" fill="#a8763d" />
      <path d={SMALL} fill="#f4dca1" stroke="#dcb978" strokeWidth="3" />
      <path d={SMALL} transform="translate(0 -4) scale(.74)" fill="#5cb83f" stroke="#3f8f2e" strokeWidth="3" />
      <Palm x={-28} y={0} s={0.7} delay={0.2} />
      <Palm x={26} y={12} s={0.8} flip={-1} delay={1.1} />
    </g>
  );
}

const PATCHES = [
  [700, 420, 40, 16], [810, 392, 42, 16], [920, 420, 40, 16], [985, 470, 36, 15],
  [930, 522, 40, 16], [815, 535, 42, 16], [700, 515, 40, 16], [645, 465, 34, 14],
];

const MAIN_PALMS = [
  [700, 362, 0.9, 1], [935, 352, 1, -1],
  [545, 468, 1, 1], [1085, 468, 1.05, -1],
  [575, 545, 0.95, 1], [1045, 545, 0.95, -1],
  [770, 592, 0.9, 1], [905, 588, 0.9, -1],
];

export default function Islands() {
  return (
    <svg className="islands" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="shallow">
          <stop offset="0" stopColor="#a6f5e4" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#5fdcd8" stopOpacity="0.65" />
          <stop offset="1" stopColor="#27c3d0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* small islands first (they sit behind) */}
      <SmallIsland x={250} y={250} s={1} />
      <SmallIsland x={1390} y={230} s={0.9} flip={-1} />
      <SmallIsland x={160} y={630} s={0.8} flip={-1} />
      <SmallIsland x={1440} y={650} s={1.1} />
      <SmallIsland x={470} y={800} s={0.75} />
      <SmallIsland x={1140} y={810} s={0.7} flip={-1} />

      {/* main island */}
      <ellipse cx="815" cy="455" rx="540" ry="310" fill="url(#shallow)" />
      <g className="foam">
        <path d={MAIN} transform="translate(-49 -27) scale(1.06)" fill="#fff" fillOpacity=".55" stroke="#fff" strokeWidth="8" />
      </g>
      <path d={MAIN} transform="translate(0 24)" fill="#8d6232" />
      <path d={MAIN} transform="translate(0 14)" fill="#a8763d" />
      <path d={MAIN} fill="#f4dca1" stroke="#dcb978" strokeWidth="4" />
      <path d={MAIN} transform="translate(114 64) scale(.86)" fill="#5cb83f" stroke="#3f8f2e" strokeWidth="4" />
      <path d={MAIN} transform="translate(326 182) scale(.6)" fill="#86d24f" stroke="#a6e26a" strokeWidth="5" />

      {/* dirt patches: spots where clans will stand (Task 3) */}
      {PATCHES.map(([cx, cy, rx, ry], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#e8cf94" fillOpacity=".6" />
      ))}

      {/* rocks and bushes */}
      <ellipse cx="620" cy="400" rx="16" ry="10" fill="#9aa3ab" />
      <ellipse cx="1010" cy="420" rx="14" ry="9" fill="#9aa3ab" />
      <circle cx="660" cy="372" r="14" fill="#3f9e2f" />
      <circle cx="985" cy="385" r="16" fill="#3f9e2f" />
      <circle cx="850" cy="575" r="14" fill="#3f9e2f" />

      {MAIN_PALMS.map(([x, y, s, f], i) => (
        <Palm key={i} x={x} y={y} s={s} flip={f} delay={i * 0.4} />
      ))}
    </svg>
  );
}