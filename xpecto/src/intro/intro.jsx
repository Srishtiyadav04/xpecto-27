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

// two depth layers of cloud clusters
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

export default function IntroScene() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const reach = Math.max(W, H) * 1.1;
      const halfDiag = Math.hypot(W / 2, H / 2);

      gsap.set(".xpecto", { opacity: 0.15, scale: 0.96 });
      gsap.set(".world", { transformOrigin: "50% 55%" });

      const tl = gsap.timeline({ delay: 0.5 });

      tl.to(".xpecto", { opacity: 1, scale: 1.04, duration: 1.6, ease: "sine.in" })
        .to(".xpecto", { opacity: 0, scale: 1.08, duration: 1.4, ease: "sine.out" })
        .addLabel("part", "-=0.8");

      // solid white backing thins out as the clusters start to move
      tl.to(".cloud-fill", { opacity: 0, duration: 1.8, ease: "power1.inOut" }, "part+=0.3");

      // slow zoom toward the island
      tl.to(".world", { scale: 1.12, duration: 8, ease: "sine.inOut" }, "part");

      // every cluster drifts away from the center on its own path
      root.current.querySelectorAll(".cluster").forEach((el) => {
        const front = el.dataset.layer === "front";
        const cx = parseFloat(el.dataset.x);
        const cy = parseFloat(el.dataset.y);

        const vx = ((cx - 50) / 100) * W;
        const vy = ((cy - 50) / 100) * H;
        const fromCenter = Math.hypot(vx, vy);

        let angle = fromCenter < 40 ? Math.random() * Math.PI * 2 : Math.atan2(vy, vx);
        angle += (Math.random() - 0.5) * 0.7; // organic wobble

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

      <h1 className="xpecto">XPECTO</h1>
    </div>
  );
}