import { MAIN_ISLAND, SMALL_ISLANDS, CHARACTERS, CLANS } from "./sceneConfig.js";

const MAIN =
  "M470 470 C460 400 540 340 640 330 C710 300 820 270 900 310 C980 330 1090 340 1120 410 C1160 460 1130 540 1050 570 C980 620 860 640 760 620 C660 605 530 600 490 540 C475 520 470 495 470 470 Z";

const SMALL =
  "M-100 0 C-100 -45 -50 -65 0 -62 C55 -68 105 -35 100 8 C98 50 45 68 -5 62 C-60 66 -100 40 -100 0 Z";

const MAIN_PALMS = [
  [640, 352, 0.9, 1], [980, 350, 1, -1],
  [545, 468, 1, 1], [1085, 468, 1.05, -1],
  [575, 545, 0.95, 1], [1045, 545, 0.95, -1],
  [740, 606, 0.9, 1], [895, 603, 0.9, -1],
];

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

function Hq() {
  return (
    <>
      <rect x="-38" y="-14" width="76" height="14" rx="3" fill="#9aa3ab" stroke="#6c757d" strokeWidth="2" />
      <rect x="-32" y="-46" width="64" height="34" fill="#c9965a" stroke="#7a4d26" strokeWidth="2.5" />
      <path d="M-42 -44 L0 -84 L42 -44 Z" fill="#c0392b" stroke="#7b241c" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-9" y="-30" width="18" height="20" rx="3" fill="#5a3a1c" />
      <rect x="-27" y="-38" width="12" height="12" fill="#fde9a8" stroke="#7a4d26" strokeWidth="2" />
      <rect x="15" y="-38" width="12" height="12" fill="#fde9a8" stroke="#7a4d26" strokeWidth="2" />
    </>
  );
}

function Tower() {
  return (
    <>
      <path d="M-20 0 L-12 -62 L12 -62 L20 0 Z" fill="#a8763d" stroke="#6b4220" strokeWidth="2.5" />
      <path d="M-16 -18 L16 -46 M16 -18 L-16 -46" stroke="#6b4220" strokeWidth="3" />
      <rect x="-26" y="-74" width="52" height="14" rx="3" fill="#c9965a" stroke="#6b4220" strokeWidth="2.5" />
      <rect x="-24" y="-84" width="48" height="12" fill="#d8b98a" stroke="#6b4220" strokeWidth="2" />
      <path d="M-30 -84 L0 -104 L30 -84 Z" fill="#2e7d32" stroke="#1b4d1e" strokeWidth="3" strokeLinejoin="round" />
    </>
  );
}

function Cannon() {
  return (
    <>
      <ellipse cx="0" cy="-6" rx="36" ry="12" fill="#8d6232" stroke="#5a3a1c" strokeWidth="2.5" />
      <g transform="rotate(-25 0 -22)">
        <rect x="-8" y="-34" width="46" height="20" rx="8" fill="#4b545c" stroke="#252b30" strokeWidth="2.5" />
        <rect x="30" y="-37" width="12" height="26" rx="4" fill="#3a4147" stroke="#252b30" strokeWidth="2" />
      </g>
      <circle cx="-6" cy="-16" r="16" fill="#6c757d" stroke="#252b30" strokeWidth="2.5" />
      <circle cx="-6" cy="-16" r="6" fill="#3a4147" />
    </>
  );
}

function Vault() {
  return (
    <>
      <rect x="-34" y="-40" width="68" height="40" rx="6" fill="#6c757d" stroke="#3a4147" strokeWidth="3" />
      <rect x="-34" y="-40" width="68" height="12" rx="6" fill="#8b959c" />
      <circle cx="0" cy="-18" r="12" fill="#f1c40f" stroke="#9a7d0a" strokeWidth="3" />
      <circle cx="0" cy="-18" r="4" fill="#9a7d0a" />
    </>
  );
}

function Barracks() {
  return (
    <>
      <path d="M-38 0 L-30 -34 L30 -34 L38 0 Z" fill="#c9b27a" stroke="#7a6a3a" strokeWidth="2.5" />
      <path d="M-40 -32 L0 -66 L40 -32 Z" fill="#a93226" stroke="#641e16" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-12 0 L-8 -22 L8 -22 L12 0 Z" fill="#3b2a14" />
    </>
  );
}

function Stall() {
  const strips = Array.from({ length: 6 }, (_, i) => {
    const x0 = -42 + i * 14;
    const x1 = x0 + 14;
    return (
      <path
        key={i}
        d={`M${x0} -44 L${x1} -44 L${x1 * 0.86} -64 L${x0 * 0.86} -64 Z`}
        fill={i % 2 ? "#fff" : "#e74c3c"}
      />
    );
  });
  return (
    <>
      <rect x="-34" y="-22" width="68" height="22" fill="#b98a55" stroke="#6b4220" strokeWidth="2.5" />
      <rect x="-34" y="-44" width="4" height="22" fill="#6b4220" />
      <rect x="30" y="-44" width="4" height="22" fill="#6b4220" />
      {strips}
    </>
  );
}

const BUILDINGS = {
  hq:       { Art: Hq,       h: 84 },
  tower:    { Art: Tower,    h: 104 },
  cannon:   { Art: Cannon,   h: 56 },
  vault:    { Art: Vault,    h: 44 },
  barracks: { Art: Barracks, h: 66 },
  stall:    { Art: Stall,    h: 64 },
};

function Clan({ clan }) {
  const { Art, h } = BUILDINGS[clan.building];
  return (
    <g transform={`translate(${clan.x} ${clan.y})`}>
      <ellipse cx="0" cy="3" rx="56" ry="18" fill="#d9b878" fillOpacity=".75" />
      <ellipse cx="0" cy="0" rx="48" ry="14" fill="#e8cf94" />
      <Art />
      <g transform={`translate(0 ${-h})`}>
        <line x1="0" y1="0" x2="0" y2="-38" stroke="#4a2f14" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 -38 L30 -32 L0 -22 Z" fill={clan.color} stroke="#222" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function SmallIsland({ island }) {
  const { src, x, y, s, flip, width, height } = island;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      {src ? (
        <image href={src} x={-width / 2} y={-height / 2} width={width} height={height} />
      ) : (
        <>
          <ellipse rx="215" ry="145" fill="url(#shallow)" />
          <g className="foam">
            <path d={SMALL} transform="scale(1.12)" fill="#fff" fillOpacity=".55" stroke="#fff" strokeWidth="6" />
          </g>
          <path d={SMALL} transform="translate(0 12)" fill="#a8763d" />
          <path d={SMALL} fill="#f4dca1" stroke="#dcb978" strokeWidth="3" />
          <path d={SMALL} transform="translate(0 -4) scale(.74)" fill="#5cb83f" stroke="#3f8f2e" strokeWidth="3" />
          <Palm x={-28} y={0} s={0.7} delay={0.2} />
          <Palm x={26} y={12} s={0.8} flip={-1} delay={1.1} />
        </>
      )}
    </g>
  );
}

function MainIsland() {
  const { src, cx, cy, width, height } = MAIN_ISLAND;

  if (src) {
    return <image href={src} x={cx - width / 2} y={cy - height / 2} width={width} height={height} />;
  }

  return (
    <>
      <ellipse cx="815" cy="455" rx="540" ry="310" fill="url(#shallow)" />
      <g className="foam">
        <path d={MAIN} transform="translate(-49 -27) scale(1.06)" fill="#fff" fillOpacity=".55" stroke="#fff" strokeWidth="8" />
      </g>
      <path d={MAIN} transform="translate(0 24)" fill="#8d6232" />
      <path d={MAIN} transform="translate(0 14)" fill="#a8763d" />
      <path d={MAIN} fill="#f4dca1" stroke="#dcb978" strokeWidth="4" />
      <path d={MAIN} transform="translate(114 64) scale(.86)" fill="#5cb83f" stroke="#3f8f2e" strokeWidth="4" />
      <path d={MAIN} transform="translate(326 182) scale(.6)" fill="#86d24f" stroke="#a6e26a" strokeWidth="5" />

      <ellipse cx="585" cy="430" rx="16" ry="10" fill="#9aa3ab" />
      <ellipse cx="1045" cy="440" rx="14" ry="9" fill="#9aa3ab" />
      <circle cx="600" cy="385" r="14" fill="#3f9e2f" />
      <circle cx="1030" cy="385" r="16" fill="#3f9e2f" />
      <circle cx="1040" cy="520" r="14" fill="#3f9e2f" />

      {MAIN_PALMS.map(([x, y, s, f], i) => (
        <Palm key={i} x={x} y={y} s={s} flip={f} delay={i * 0.4} />
      ))}

      {[...CLANS].sort((a, b) => a.y - b.y).map((clan) => (
        <Clan key={clan.id} clan={clan} />
      ))}
    </>
  );
}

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

      {SMALL_ISLANDS.map((island, i) => (
        <SmallIsland key={i} island={island} />
      ))}

      <MainIsland />

      {CHARACTERS.map((c) => (
        <image key={c.id} href={c.src} x={c.x - c.width / 2} y={c.y - c.height} width={c.width} height={c.height} />
      ))}
    </svg>
  );
}