import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import Islands from "./Islands.jsx";
import "./intro.css";

function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYERS = {
  back:  { name: "back",  seed: 3,  cols: 4, rows: 3, perCluster: 5, size: [22, 34], shadeChance: 0.85 },
  front: { name: "front", seed: 11, cols: 5, rows: 4, perCluster: 5, size: [18, 30], shadeChance: 0.25 },
};

function makeClusters({ seed, cols, rows, perCluster, size, shadeChance }) {
  const rand = seeded(seed);
  const out = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const puffs = Array.from({ length: perCluster }, () => ({
        dx: (rand() - 0.5) * 18,
        dy: (rand() - 0.5) * 10,
        size: size[0] + rand() * (size[1] - size[0]),
        shade: rand() < shadeChance,
      })).sort((a, b) => Number(b.shade) - Number(a.shade));
      out.push({
        x: (c / (cols - 1)) * 100 + (rand() - 0.5) * 10,
        y: (r / (rows - 1)) * 100 + (rand() - 0.5) * 10,
        puffs,
      });
    }
  }
  return out;
}

function CloudLayer({ config }) {
  const clusters = useMemo(() => makeClusters(config), [config]);
  return (
    <div className={`layer layer-${config.name}`}>
      {clusters.map((cl, i) => (
        <div
          key={i}
          className="cluster"
          data-layer={config.name}
          data-x={cl.x}
          data-y={cl.y}
          style={{ left: `${cl.x}%`, top: `${cl.y}%` }}
        >
          {cl.puffs.map((p, j) => (
            <div
              key={j}
              className={p.shade ? "puff shade" : "puff"}
              style={{
                left: `${p.dx}vmax`,
                top: `${p.dy + (p.shade ? 1.5 : 0)}vmax`,
                width: `${p.size}vmax`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

const TITLE_PROPS = {
  x: 550,
  textAnchor: "middle",
  fontFamily: "'Lilita One', sans-serif",
  fontSize: 210,
  letterSpacing: 4,
};

export default function IntroScene({ onIntroComplete }) {
  const root = useRef(null);
  const doneRef = useRef(onIntroComplete);
  doneRef.current = onIntroComplete;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const reach = Math.max(W, H) * 1.1;
      const halfDiag = Math.hypot(W / 2, H / 2);

      gsap.set(".xpecto", { opacity: 0.15, scale: 0.9 });
      gsap.set(".glow", { opacity: 0, scale: 0.6 });
      gsap.set(".logo-shine", { x: 0 });
      gsap.set(".world", { transformOrigin: "51% 50.5%", scale: 1 });

      const tl = gsap.timeline({
        delay: 0.5,
        onComplete: () => {
          gsap.set(".layer, .cloud-fill, .xpecto", { display: "none" });
          doneRef.current?.();
        },
      });

      tl.addLabel("flash")
        .to(".xpecto", { opacity: 1, scale: 1.04, duration: 1, ease: "back.out(2)" }, "flash")
        .to(".glow", { opacity: 1, scale: 1.15, duration: 0.6, ease: "power2.out" }, "flash+=0.3")
        .to(".logo-shine", { x: 1500, duration: 1, ease: "power1.inOut" }, "flash+=1.2")
        .to(".glow", { opacity: 0, duration: 0.9, ease: "power1.in" }, "flash+=1.8")
        .to(".xpecto", { opacity: 0.35, duration: 0.6, ease: "sine.inOut" }, "flash+=2.6")
        .to(".xpecto", { opacity: 0, scale: 1.1, duration: 1.2, ease: "sine.out" }, "flash+=3.2")
        .addLabel("part", "flash+=3.4");

      tl.to(".cloud-fill", { opacity: 0, duration: 1.8, ease: "power1.inOut" }, "part+=0.3");
      tl.to(".world", { scale: 1.35, duration: 9, ease: "power2.out" }, "part");

      root.current.querySelectorAll(".cluster").forEach((el) => {
        const front = el.dataset.layer === "front";
        const cx = parseFloat(el.dataset.x);
        const cy = parseFloat(el.dataset.y);

        const vx = ((cx - 50) / 100) * W;
        const vy = ((cy - 50) / 100) * H;
        const fromCenter = Math.hypot(vx, vy);

        let angle = fromCenter < 40 ? Math.random() * Math.PI * 2 : Math.atan2(vy, vx);
        angle += (Math.random() - 0.5) * 0.7;

        const dist = reach * (front ? 1.25 : 0.8) * (0.8 + Math.random() * 0.4);
        const dur = front ? 4.6 : 6.2;
        const delay = (fromCenter / halfDiag) * 0.7 + Math.random() * 0.6;

        tl.to(
          el,
          {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist,
            scale: 1.3,
            duration: dur,
            ease: "sine.inOut",
          },
          `part+=${delay}`
        );
        tl.to(el, { opacity: 0, duration: dur * 0.5, ease: "none" }, `part+=${delay + dur * 0.5}`);
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tl.progress(1);
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="intro" ref={root}>
      <div className="world">
        <div className="sea">
          <div className="waves waves-a" />
          <div className="waves waves-b" />
        </div>
        <Islands />
      </div>

      <div className="cloud-fill" />
      <CloudLayer config={LAYERS.back} />
      <CloudLayer config={LAYERS.front} />

      <h1 className="xpecto" aria-label="XPECTO">
        <span className="glow" />
        <svg className="logo" viewBox="0 0 1100 270" aria-hidden="true">
          <defs>
            <linearGradient id="iceFill" gradientUnits="userSpaceOnUse" x1="0" y1="48" x2="0" y2="198">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.22" stopColor="#eafaff" />
              <stop offset="0.42" stopColor="#b6e9fc" />
              <stop offset="0.5" stopColor="#7fd2f4" />
              <stop offset="0.72" stopColor="#3f9fe0" />
              <stop offset="1" stopColor="#1f6db3" />
            </linearGradient>

            <linearGradient id="gloss" gradientUnits="userSpaceOnUse" x1="0" y1="48" x2="0" y2="125">
              <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
              <stop offset="0.94" stopColor="#fff" stopOpacity="0.25" />
              <stop offset="0.95" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>

            <pattern id="facets" patternUnits="userSpaceOnUse" width="46" height="46" patternTransform="rotate(28)">
              <rect width="12" height="46" fill="#fff" fillOpacity="0.22" />
            </pattern>

            <linearGradient id="shineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>

            <clipPath id="titleClip">
              <text {...TITLE_PROPS} y="195">XPECTO</text>
            </clipPath>
          </defs>

          {[16, 12, 8, 4].map((d) => (
            <text
              key={d}
              {...TITLE_PROPS}
              y={195 + d}
              fill="#0a2342"
              stroke="#0a2342"
              strokeWidth="34"
              strokeLinejoin="round"
            >
              XPECTO
            </text>
          ))}
          <text {...TITLE_PROPS} y="195" fill="#0d2a4d" stroke="#0d2a4d" strokeWidth="34" strokeLinejoin="round">
            XPECTO
          </text>
          <text {...TITLE_PROPS} y="195" fill="url(#iceFill)" stroke="#c8efff" strokeWidth="2.5" strokeLinejoin="round">
            XPECTO
          </text>
          <text {...TITLE_PROPS} y="195" fill="url(#facets)">XPECTO</text>
          <text {...TITLE_PROPS} y="195" fill="url(#gloss)">XPECTO</text>

          <g clipPath="url(#titleClip)">
            <rect className="logo-shine" x="-250" y="-10" width="160" height="300" fill="url(#shineGrad)" />
          </g>
        </svg>
      </h1>
    </div>
  );
}