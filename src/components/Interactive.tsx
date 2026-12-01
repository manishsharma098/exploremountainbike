'use client';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESTS, FAQ, TRIPS, byId, dest } from '@/lib/data';
import { Arrow } from './ui';

export function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <div>
      {FAQ.map(([q, a], i) => (
        <div className={`faq-item rv ${open === i ? 'open' : ''}`} key={q}>
          <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>{q}<i>+</i></button>
          <div className="faq-a"><div><p>{a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

export function ContactForm() {
  const sp = useSearchParams();
  const selectedDest = dest(sp.get('dest') || '');
  const selectedTrip = byId(TRIPS, 'slug', sp.get('trip') || '');
  const whereDefault = selectedTrip?.name || selectedDest?.name || 'Surprise us';
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    // hook this up to your form backend / email API
    setSent(true);
  };
  return (
    <form className="form rv" onSubmit={submit} noValidate>
      {(selectedTrip || selectedDest) && (
        <p className="form-pick full">
          Booking{selectedTrip ? `: ${selectedTrip.name}` : ''}{selectedDest ? ` · ${selectedDest.name}` : ''}. Hold a spot free — confirm with a deposit within a week.
        </p>
      )}
      <label>Your name<input name="name" placeholder="Maria Lindgren" required /></label>
      <label>Email<input name="email" type="email" placeholder="you@email.com" required /></label>
      <label>Where to / which tour
        <select name="where" defaultValue={whereDefault}>
          <option>Surprise us</option>
          {DESTS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
          {TRIPS.map((t) => <option key={t.slug} value={t.name}>{t.name}</option>)}
        </select>
      </label>
      <label>When<input name="when" placeholder="Next June, about a week" /></label>
      <label className="full">Anything else<textarea name="msg" placeholder="Who is coming, what you like to ride, what you want to skip." defaultValue={selectedTrip ? `I want to book ${selectedTrip.name}.` : ''} /></label>
      <button className="btn btn-lime" type="submit" disabled={sent}>Book / send enquiry <Arrow /></button>
      {sent && <p className="form-ok" style={{ display: 'block' }}>Thanks — a planner will reply within a day with dates and next steps.</p>}
    </form>
  );
}

/* About page: parallax collage, bouncing sticker, counting stats. */
export function AboutFx({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>('.collage .c').forEach((c) => gsap.to(c, { yPercent: +(c.dataset.speed || 0) * -1.5, ease: 'none', scrollTrigger: { trigger: '.collage', start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.from('.sticker', { scale: 0.92, rotate: -8, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.collage', start: 'top 70%', once: true } });
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, { v: +(el.dataset.count || 0), duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });
  }, { scope: ref });
  return <div ref={ref}>{children}</div>;
}
