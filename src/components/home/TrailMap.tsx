'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, isMobile } from '@/lib/gsap';
import { TRAIL, IMG } from '@/lib/data';

const DESKTOP = [[0.08, 0.72], [0.24, 0.53], [0.41, 0.68], [0.56, 0.34], [0.72, 0.56], [0.9, 0.3]];
const MOBILE = [[0.12, 0.62], [0.3, 0.48], [0.45, 0.66], [0.6, 0.42], [0.76, 0.58], [0.9, 0.4]];
const EW = 460, EH = 70;
const fmt = (n: number) => n.toLocaleString('en-US');

/* Hand-drawn-looking contour lines for the background. */
function drawTopo(svg: SVGSVGElement) {
  const w = svg.clientWidth, h = svg.clientHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const centers = [[0.15, 0.3], [0.5, 0.15], [0.8, 0.4], [0.3, 0.85], [0.7, 0.9], [0.95, 0.05]];
  let out = '';
  centers.forEach(([cx, cy], ci) => {
    for (let r = 1; r <= 9; r++) {
      const R = r * Math.min(w, h) * 0.05, pts = [];
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        const n = 1 + 0.22 * Math.sin(t * 3 + ci + r * 0.3) + 0.12 * Math.cos(t * 5 - ci * 2 + r * 0.2);
        pts.push(`${(cx * w + Math.cos(t) * R * n * 1.4).toFixed(1)},${(cy * h + Math.sin(t) * R * n).toFixed(1)}`);
      }
      out += `<path d="M${pts.join('L')}Z" fill="none" stroke="rgba(247,248,245,${r % 4 === 0 ? 0.22 : 0.1})" stroke-width="1"/>`;
    }
  });
  svg.innerHTML = out;
}

/* Elevation profile path (area under the curve). */
const elevPath = () => {
  const max = Math.max(...TRAIL.map((s) => s.alt)) * 1.15;
  const ep = TRAIL.map((s, i) => [(i / (TRAIL.length - 1)) * EW, EH - (s.alt / max) * EH]);
  let d = `M0,${EH} L${ep[0]}`;
  for (let i = 1; i < ep.length; i++) { const mx = (ep[i - 1][0] + ep[i][0]) / 2; d += ` C${mx},${ep[i - 1][1]} ${mx},${ep[i][1]} ${ep[i]}`; }
  return d + ` L${EW},${EH}Z`;
};

export default function TrailMap() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    const pin = root.querySelector<HTMLElement>('.trail-pin')!;
    const svg = root.querySelector<SVGSVGElement>('.trail-svg')!;
    const route = root.querySelector<SVGPathElement>('.route')!;
    const bg = root.querySelector<SVGPathElement>('.route-bg')!;
    const stops = Array.from(root.querySelectorAll<HTMLElement>('.trail-stop'));
    const pop = root.querySelector<HTMLElement>('.trail-pop')!;
    const popImgs = Array.from(pop.querySelectorAll('img'));
    const clip = root.querySelector('#ec rect')!;
    const altn = root.querySelector('.altn')!;
    const dayEl = root.querySelector('.trail-elev .day')!;
    let L = 0, stopLen: number[] = [], pts: number[][] = [], lastP = 0, curStop = -1;

    const update = (p: number) => {
      lastP = p;
      const len = p * L;
      route.style.strokeDashoffset = String(L - len);
      let idx = 0;
      stopLen.forEach((s, i) => { if (len >= s - 2) idx = i; });
      stops.forEach((s, i) => { s.classList.toggle('on', i <= idx); s.classList.toggle('cur', i === idx); });
      clip.setAttribute('width', String(p * EW));
      const a = TRAIL[idx], b = TRAIL[Math.min(idx + 1, TRAIL.length - 1)];
      const f = idx < TRAIL.length - 1 ? (len - stopLen[idx]) / (stopLen[idx + 1] - stopLen[idx]) : 0;
      altn.textContent = fmt(Math.round(a.alt + (b.alt - a.alt) * Math.max(0, Math.min(1, f))));
      if (idx === curStop) return;
      curStop = idx;
      dayEl.textContent = 'Day ' + a.day;
      popImgs.forEach((im, i) => gsap.to(im, { opacity: i === idx ? 1 : 0, duration: 0.4 }));
      const nm = pop.querySelector('.nm'), dd = pop.querySelector('.dd'), aa = pop.querySelector('.aa');
      if (nm) nm.textContent = a.name;
      if (dd) dd.textContent = 'Day ' + a.day;
      if (aa) aa.textContent = fmt(a.alt) + ' m';
      const [x, y] = pts[idx], above = y > pin.clientHeight * 0.45;
      gsap.to(pop, { left: Math.min(Math.max(x - pop.offsetWidth / 2, 16), pin.clientWidth - pop.offsetWidth - 16), top: above ? y - pop.offsetHeight - 34 : y + 34, duration: 0.7, ease: 'expo.out' });
      gsap.fromTo(pop, { scale: 0.96 }, { scale: 1, duration: 0.45, ease: 'power3.out' });
    };

    const build = () => {
      const w = pin.clientWidth, h = pin.clientHeight;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      pts = (isMobile() ? MOBILE : DESKTOP).map(([x, y]) => [x * w, y * h]);
      // Catmull-Rom through the stops, as cubic beziers
      let d = `M${pts[0]}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
      }
      route.setAttribute('d', d);
      bg.setAttribute('d', d);
      L = route.getTotalLength();
      route.style.strokeDasharray = String(L);
      stopLen = pts.map(([x, y]) => {
        let best = 0, bd = Infinity;
        for (let s = 0; s <= L; s += 4) { const p = route.getPointAtLength(s), dd = (p.x - x) ** 2 + (p.y - y) ** 2; if (dd < bd) { bd = dd; best = s; } }
        return best;
      });
      stops.forEach((s, i) => { s.style.left = pts[i][0] + 'px'; s.style.top = pts[i][1] + 'px'; });
      drawTopo(root.querySelector<SVGSVGElement>('.trail-topo')!);
      curStop = -1;
      update(lastP);
    };

    build();
    ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (s) => update(s.progress) });
    let rt: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(build, 200); };
    window.addEventListener('resize', onResize);
    return () => { clearTimeout(rt); window.removeEventListener('resize', onResize); };
  }, { scope: ref });

  const ep = elevPath();
  return (
    <section className="trail" ref={ref}>
      <div className="trail-pin">
        <svg className="trail-topo" />
        <div className="trail-head">
          <h2 className="h-m">Nine days in the saddle.</h2>
          <p>A loop our guides ride before it goes on sale. Scroll to follow the Matterhorn circuit, climb by climb.</p>
        </div>
        <svg className="trail-svg"><path className="route-bg" /><path className="route" /></svg>
        {TRAIL.map((s) => <div className="trail-stop" key={s.name}><div className="dot" /><span className="lbl">{s.name}</span></div>)}
        <div className="trail-pop">
          <div className="im">{TRAIL.map((s, i) => <img key={s.name} src={IMG(s.img)} alt="" width={320} height={180} loading={i ? 'lazy' : 'eager'} decoding="async" style={{ opacity: i ? 0 : 1 }} />)}</div>
          <div className="tx">
            <div className="nm">{TRAIL[0].name}</div>
            <div className="pills" style={{ gap: 6 }}>
              <span className="pill pill-xs pill-lime dd">Day {TRAIL[0].day}</span>
              <span className="pill pill-xs pill-line aa">{TRAIL[0].alt} m</span>
            </div>
          </div>
        </div>
        <div className="trail-elev">
          <div className="row"><span className="alt"><span className="altn">{TRAIL[0].alt}</span> <small>m</small></span><span className="day">Day {TRAIL[0].day}</span></div>
          <svg className="elev" viewBox={`0 0 ${EW} ${EH}`} preserveAspectRatio="none">
            <defs><clipPath id="ec"><rect width="0" height={EH} /></clipPath></defs>
            <path d={ep} fill="rgba(247,248,245,.12)" />
            <path d={ep} fill="rgba(212,255,63,.5)" clipPath="url(#ec)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
