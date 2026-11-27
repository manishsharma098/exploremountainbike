'use client';
import { useRef } from 'react';
import { gsap, Draggable, useGSAP, isMobile } from '@/lib/gsap';
import { POSTCARDS } from '@/lib/data';
import { Img } from '../ui';

const DESK = [[0.13, 0.08], [0.27, 0.0], [0.42, 0.14], [0.56, 0.02], [0.68, 0.12]];
const MOB = [[0.02, 0.02], [0.45, 0.06], [0.1, 0.36], [0.5, 0.42], [0.2, 0.66]];

/* Scattered polaroids you can drag around. */
export default function Postcards() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const stage = ref.current, cards = gsap.utils.toArray<HTMLElement>('.postcard');
    if (!stage || !cards[0]) return;
    const place = () => {
      const w = stage.clientWidth, cw = cards[0].offsetWidth, pos = isMobile() ? MOB : DESK;
      cards.forEach((c, i) => gsap.set(c, { left: Math.min(pos[i][0] * w, w - cw), top: pos[i][1] * stage.clientHeight, rotate: POSTCARDS[i].rot, x: 0, y: 0 }));
    };
    place();
    gsap.from(cards, { y: 260, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: stage, start: 'top 80%', once: true } });
    let z = 10;
    const ds = Draggable.create(cards, {
      bounds: stage, edgeResistance: 0.7,
      onPress() { this.target.style.zIndex = ++z; gsap.to(this.target, { scale: 1.05, rotate: 0, boxShadow: '0 40px 80px rgba(11,20,16,.25)', duration: 0.3 }); },
      onRelease() { gsap.to(this.target, { scale: 1, rotate: (Math.random() - 0.5) * 8, boxShadow: '0 24px 50px rgba(11,20,16,.16)', duration: 0.45, ease: 'power3.out' }); },
    });
    window.addEventListener('resize', place);
    return () => { ds.forEach((d) => d.kill()); window.removeEventListener('resize', place); };
  }, { scope: ref });

  return (
    <div className="post-stage" ref={ref}>
      {POSTCARDS.map((c) => (
        <div className="postcard" key={c.who}>
          <div className="im"><Img k={c.img} sizes="240px" draggable={false} /></div>
          <p>{c.text}</p>
          <span>— {c.who}</span>
        </div>
      ))}
    </div>
  );
}
