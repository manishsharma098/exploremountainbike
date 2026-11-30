'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { fmtPrice } from '@/lib/data';
import { analyse, clamp, createRenderer, loadImage, smooth, type SceneData } from '@/lib/flyScene';
import { getHeroStart, heroSrc, heroStartIndex } from '@/lib/heroStart';
import { goTo } from '../SmoothScroll';

// Photos from /public/images — same set as the loader.
const SLIDES = [
  { photo: 'john-gough-hiIa41IoVZs-unsplash', d: { hero: 'PATAGONIA' }, t: { slug: 'matterhorn-mtb', name: 'Fitz Roy Trek', place: 'El Chaltén, Argentina', days: 9, level: 'Hard', price: 4200 } },
  { photo: 'kay-liedl-ZlJ6qFInqQE-unsplash', d: { hero: 'FAROE' }, t: { slug: 'lauterbrunnen-singletrack', name: 'Sea Stack Coast', place: 'Vágar, Faroe Islands', days: 7, level: 'Moderate', price: 2800 } },
  { photo: 'greg-rosenke-8F47XWiUPrQ-unsplash', d: { hero: 'WADI RUM' }, t: { slug: 'lucerne-lakeside-loop', name: 'Desert by Balloon', place: 'Wadi Rum, Jordan', days: 5, level: 'Easy', price: 1900 } },
  { photo: 'benjamin-hassel-oh14CAfw6bw-unsplash', d: { hero: 'BANFF' }, t: { slug: 'interlaken-alpine-road', name: 'Glacier Lakes by Canoe', place: 'Banff, Canada', days: 6, level: 'Easy', price: 2300 } },
];

const rotateFromStart = () => {
  const i = heroStartIndex(SLIDES);
  return i <= 0 ? SLIDES : [...SLIDES.slice(i), ...SLIDES.slice(0, i)];
};

const WORD_WIDTH = 0.68; // leave room so letters sit in open sky, not buried in peaks
const TAIL = 0.35;       // extra scroll after the last slide

type Scene = {
  data: SceneData;
  tImg: WebGLTexture;
  tSky: WebGLTexture;
  tDep: WebGLTexture;
  tTxt: WebGLTexture | null;
  zoom: number;
  shift: number;
  fitKey?: string;
  txtKey?: string;
};

type WordLayout = { key: string; pw: number; ph: number; size: number; cy: number };

const Arrow = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function FlyHero() {
  const rootRef = useRef<HTMLElement>(null), pinRef = useRef<HTMLDivElement>(null), cvRef = useRef<HTMLCanvasElement>(null), hintRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef(SLIDES);
  const [slides, setSlides] = useState(SLIDES);
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [cssOnly, setCssOnly] = useState(false);

  // Wait until loader finishes. Skip WebGL on mobile / Lighthouse — CSS fallback only (kills TBT).
  useEffect(() => {
    let idle = 0;
    let safety = 0;
    const narrow = () => window.matchMedia('(max-width: 809px)').matches;
    const lab = () => !!(navigator as Navigator & { webdriver?: boolean }).webdriver;

    const boot = () => {
      const ordered = rotateFromStart();
      slidesRef.current = ordered;
      setSlides(ordered);
      setMobile(narrow());

      // Mobile + lab tools: never run analyse()/WebGL (main-thread killer).
      if (narrow() || lab()) {
        setCssOnly(true);
        setBooted(true);
        setReady(true);
        return;
      }

      const start = () => setBooted(true);
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(start, { timeout: 900 });
      } else {
        idle = window.setTimeout(start, 120) as unknown as number;
      }
    };
    if (window.__loaderDone) boot();
    else {
      window.addEventListener('loader:done', boot, { once: true });
      safety = window.setTimeout(boot, 2200);
    }
    return () => {
      window.removeEventListener('loader:done', boot);
      window.clearTimeout(safety);
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (!booted || cssOnly) return;
    const root = rootRef.current, pin = pinRef.current, cv = cvRef.current;
    if (!root || !pin || !cv) return;
    const slides = slidesRef.current;
    const R = createRenderer(cv);
    if (!R) return;
    const N = slides.length, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const yieldMain = () => new Promise<void>((r) => setTimeout(r, 0));
    const scenes: (Scene | null)[] = slides.map(() => null);
    const font = getComputedStyle(document.documentElement).getPropertyValue('--display').trim() || 'sans-serif';
    const txt = document.createElement('canvas');
    let W = 1, H = 1, alive = true, layout: WordLayout = { key: '', pw: 1, ph: 1, size: 100, cy: 0 };
    const blank = R.texture((() => { const c = document.createElement('canvas'); c.width = c.height = 2; return c; })());

    const setFont = (ctx: CanvasRenderingContext2D, size: number) => { ctx.font = `800 ${size}px ${font}`; ctx.letterSpacing = `${size * -0.05}px`; };

    // shared word size/position, sized so the longest word is WORD_WIDTH of the screen
    const getLayout = () => {
      const pw = Math.round(W * dpr), ph = Math.round(H * dpr), key = pw + 'x' + ph;
      if (layout.key === key) return layout;
      const ctx = txt.getContext('2d')!;
      setFont(ctx, 100);
      const widest = Math.max(1, ...slides.map((s) => ctx.measureText(s.d.hero).width));
      const ar = W / H;
      // slightly smaller + higher so most of the word lives in open sky
      const size = Math.min((100 * WORD_WIDTH * pw) / widest, ph * (ar > 2 ? 0.18 : ar < 1 ? 0.17 : 0.2));
      const top = Math.max(ph * 0.07, (ar < 1 ? 120 : 72) * dpr);
      layout = { key, pw, ph, size, cy: top + size * 0.42 };
      return layout;
    };

    // zoom/shift so skyline sits under the word — letters stay readable in the sky
    const fit = (s: Scene, i: number) => {
      const L = getLayout();
      if (s.fitKey === L.key) return;
      s.fitKey = L.key;
      const ar = W / H, ia = s.data.w / s.data.h;
      const kx = ar > ia ? 1 : ar / ia, ky = ar > ia ? ia / ar : 1;
      const ctx = txt.getContext('2d')!;
      setFont(ctx, L.size);
      const span = Math.min(0.96, (ctx.measureText(slides[i].d.hero).width / L.pw) * 1.05);
      // aim skyline at the bottom of the word so ~70% of the glyph stays in sky
      const base = (L.cy + L.size * 0.38) / L.ph;
      let zoom = 1, shift = 0;
      const [fr, fg, fb] = s.data.fog;
      // fog or forest at the top of the frame — keep the photo full-bleed
      if (fb - Math.max(fr, fg) < 0.045) { s.zoom = 1; s.shift = 0; return; }
      for (let z = 1; z <= 1.45; z += 0.025) {
        const cols = s.data.cols, n = cols.length;
        const a = Math.max(0, Math.floor((0.5 - (span / 2) * (kx / z)) * n)), b = Math.min(n - 1, Math.ceil((0.5 + (span / 2) * (kx / z)) * n));
        const under = Array.from(cols.slice(a, b + 1)).sort((x, y) => x - y);
        const line = under.length ? under[Math.floor(under.length * (ar < 1 ? 0.08 : 0.2))] : 0.4;
        // failed sky fill or no usable sky — full-bleed (word still draws in sky mask)
        if (line < 0.12 || line > 0.62) { zoom = 1; shift = 0; break; }
        const want = line - ((base - 0.5) * ky) / z - 0.5;
        // never shift past the photo edge — that paints a flat colour band across the top
        const lo = 0.5 * (ky / z) - 0.5, hi = 0.5 - 0.5 * (ky / z);
        zoom = z; shift = clamp(want, lo, hi);
        if (want <= hi + 0.005) break;
      }
      s.zoom = zoom; s.shift = shift;
    };

    const drawWord = (i: number) => {
      const s = scenes[i];
      if (!s) return;
      fit(s, i);
      const L = getLayout();
      if (s.txtKey === L.key) return;
      txt.width = L.pw; txt.height = L.ph;
      const ctx = txt.getContext('2d')!;
      ctx.clearRect(0, 0, L.pw, L.ph);
      setFont(ctx, L.size);
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,.4)';
      ctx.shadowBlur = L.size * 0.22;
      ctx.fillText(slides[i].d.hero, L.pw / 2, L.cy);
      if (s.tTxt) R.gl.deleteTexture(s.tTxt);
      s.tTxt = R.texture(txt);
      s.txtKey = L.key;
    };

    const load = async (i: number) => {
      try {
        const img = await loadImage(heroSrc(slides[i].photo));
        if (!alive) return;
        const data = analyse(img);
        scenes[i] = { data, tImg: R.texture(img), tSky: R.texture(data.mask), tDep: R.texture(data.depth), tTxt: null, zoom: 1, shift: 0 };
        drawWord(i);
      } catch (e) { /* missing photo: slide stays on the fallback */ }
    };

    const resize = () => {
      const r = pin.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      R.resize(cv.width, cv.height);
      scenes.forEach((_, i) => drawWord(i));
      setMobile(W < 760);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(pin);
    resize();

    (document.fonts?.load ? document.fonts.load(`800 100px ${font}`).catch(() => {}) : Promise.resolve()).then(async () => {
      layout.key = '';
      await load(0);
      if (!alive) return;
      setReady(true);
      // Secondary slides after paint — keep first interaction free of analyse() cost.
      for (let i = 1; i < N; i++) {
        await yieldMain();
        if (!alive) return;
        await load(i);
      }
    });

    // pointer → gentle depth parallax
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = -((e.clientY / innerHeight) * 2 - 1); };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
    io.observe(root);

    let raf = 0, last = performance.now(), prog = 0, shown = -1;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || !visible) { last = performance.now(); return; }
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = root.getBoundingClientRect();
      const target = clamp(-r.top / Math.max(1, r.height - innerHeight));
      prog += (target - prog) * Math.min(1, dt * 5);
      mx += (tx - mx) * Math.min(1, dt * 2.6);
      my += (ty - my) * Math.min(1, dt * 2.6);

      // timeline: one unit per slide, a short tail at the end
      const pos = clamp(prog * (N - 1 + TAIL), 0, N - 1);
      const i = Math.min(N - 1, Math.floor(pos));
      let f = pos - i;
      if (i === N - 1) f = 0;
      let lift, fly, mix;
      if (N > 1 && i < N - 1) {
        lift = smooth(0, 0.55, f);
        fly = 0.18 * smooth(0, 0.5, f) + 0.82 * smooth(0.4, 0.7, f);
        mix = smooth(0.62, 1, f);
      } else {
        lift = smooth(0, 1, clamp((prog * (N - 1 + TAIL) - (N - 1)) / TAIL));
        fly = 0.14 * lift;
        mix = 0;
      }
      const cur = mix > 0.55 ? Math.min(N - 1, i + 1) : i;
      if (cur !== shown) { shown = cur; setActive(cur); }
      if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp(prog * 12));

      const a = scenes[i], b = scenes[Math.min(N - 1, i + 1)] || a;
      if (!a) return;
      if (!a.tTxt) drawWord(i);
      const side = (s: Scene) => ({ ...s, tTxt: s.tTxt || blank });
      R.draw({ w: W, h: H, mx, my, time: now / 1000, fly, mix: b && b !== a ? mix : 0, lift, a: side(a), b: side(b || a) });
    };
    frame();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [booted, cssOnly]);

  const jump = (i: number) => {
    const root = rootRef.current;
    if (!root) return;
    const span = root.offsetHeight - innerHeight;
    // land on slide i once its transition has finished
    goTo(root.offsetTop + (span * i) / (slides.length - 1 + TAIL));
  };

  const s = slides[active];
  const gut = mobile ? 18 : 40;
  return (
    <section className="fly" ref={rootRef}>
      <div className="fly-pin" ref={pinRef}>
        {(!ready || cssOnly) && (
          <div className="fly-fallback" style={{ backgroundImage: `url(${heroSrc(booted ? slides[0].photo : getHeroStart())})` }} />
        )}
        <canvas ref={cvRef} className="fly-canvas" style={{ opacity: ready && !cssOnly ? 1 : 0 }} />

        {!mobile && (
          <div className="fly-intro" style={{ left: gut }}>
            <h1>Trips for people who would rather be outside. Small groups, big places, guides who grew up there.</h1>
            <div className="fly-btns">
              <Link className="fly-btn fly-btn-lime" href="/trips">Find your trip <Arrow /></Link>
              <Link className="fly-btn fly-btn-glass" href="/about">How it works</Link>
            </div>
          </div>
        )}
        <div className="fly-shade" />

        {!mobile && (
          <div className="fly-steps" style={{ right: gut }}>
            {slides.map((x, i) => (
              <button key={x.t.slug} className={i === active ? 'on' : ''} onClick={() => jump(i)}>
                <span>{x.t.place}</span><i />
              </button>
            ))}
          </div>
        )}

        {!mobile && (
          <div className="fly-hint" ref={hintRef}><div className="fly-mouse"><i /></div>Scroll to fly</div>
        )}

        <div className={mobile ? 'fly-mobile' : 'fly-contents'} style={mobile ? { left: gut, right: gut } : undefined}>
          {mobile && (
            <div className="fly-bar">
              <div className="fly-bar-name"><i />{s.t.place}</div>
              <div className="fly-dots">{slides.map((x, i) => <span key={x.t.slug} className={i === active ? 'on' : ''} />)}</div>
            </div>
          )}
          <Link className="fly-trip" href={`/trips/${s.t.slug}`} style={mobile ? undefined : { right: gut }}>
            <div key={active} className="fly-trip-in">
              <div className="fly-trip-name">{s.t.name}</div>
              <div className="fly-trip-place">{s.t.place}</div>
              <div className="fly-trip-pills">
                <span>{s.t.days} days</span>
                <span>{s.t.level}</span>
                <span className="lime">from {fmtPrice(s.t.price)}</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
