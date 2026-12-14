'use client';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import type { DateRange } from 'react-day-picker';
import { track } from '@/lib/analytics';
import { gsap, useGSAP } from '@/lib/gsap';
import { DESTS, FAQ, SITE, dest } from '@/lib/data';
import { BookCalendar } from './BookCalendar';
import { Arrow } from './ui';

const formatDay = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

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

/* Public Web3Forms access key (safe in client). Env override for local swaps. */
const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'a751e9ba-14b6-47ce-9442-ecd7aa9aedf6';

export function ContactForm() {
  const sp = useSearchParams();
  const selectedDest = dest(sp.get('dest') || '');
  const whereDefault = selectedDest?.name || 'Surprise us';
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [range, setRange] = useState<DateRange | undefined>();
  const [dateError, setDateError] = useState(false);

  const whenLabel =
    range?.from && range?.to
      ? `${formatDay(range.from)} → ${formatDay(range.to)}`
      : range?.from
        ? formatDay(range.from)
        : '';

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (!range?.from || !range?.to) {
      setDateError(true);
      return;
    }
    setDateError(false);
    setError('');
    setSending(true);

    const fd = new FormData(form);
    const name = String(fd.get('name') || '');
    const email = String(fd.get('email') || '');
    const where = String(fd.get('where') || '');
    const msg = String(fd.get('msg') || '');
    track('form_submit', {
      form_name: 'contact',
      tour_name: where,
      button_location: 'contact_form',
    });

    try {
      if (!WEB3FORMS_KEY) throw new Error('missing-key');

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Explore enquiry — ${where}`,
          from_name: name,
          name,
          email,
          replyto: email,
          where,
          when: whenLabel,
          message: msg || '(no extra note)',
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !data?.success) throw new Error(data?.message || 'send failed');
      track('form_success', {
        form_name: 'contact',
        tour_name: where,
        button_location: 'contact_form',
      });
      track('tour_enquiry', {
        form_name: 'contact',
        tour_name: where,
        button_location: 'contact_form',
      });
      setSent(true);
    } catch {
      // Fallback so the enquiry still reaches hello@ if the API is down / not keyed
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Where: ${where}`,
        `When: ${whenLabel}`,
        '',
        msg,
      ].join('\n');
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Explore enquiry — ${where}`)}&body=${encodeURIComponent(body)}`;
      setError('Opened your email app to send to hello@. If nothing opened, email us directly.');
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="form rv" onSubmit={submit} noValidate>
      {selectedDest && (
        <p className="form-pick full">
          Enquiry for {selectedDest.name}. Tell us your dates and we reply within a day.
        </p>
      )}
      <label>Your name<input name="name" placeholder="Maria Lindgren" required /></label>
      <label>Email<input name="email" type="email" placeholder="you@email.com" required /></label>
      <label className="full">Where to
        <select name="where" defaultValue={whereDefault}>
          <option>Surprise us</option>
          {DESTS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
        </select>
      </label>
      <div className={`full form-when ${dateError ? 'bad' : ''}`}>
        <span>When</span>
        <input type="hidden" name="when" value={whenLabel} />
        <BookCalendar
          range={range}
          onChange={(next) => {
            setRange(next);
            if (next?.from && next?.to) setDateError(false);
          }}
          suggestedDays={7}
        />
        {dateError && <p className="form-hint">Pick a start and end date on the calendar.</p>}
      </div>
      <label className="full">Anything else<textarea name="msg" placeholder="Who is coming, what you like to ride, what you want to skip." /></label>
      <button className="btn btn-lime" type="submit" disabled={sent || sending}>
        {sending ? 'Sending…' : sent && !error ? 'Enquiry sent' : 'Book / send enquiry'} {!sent && <Arrow />}
      </button>
      {sent && !error && <p className="form-ok" style={{ display: 'block' }}>Thanks — a planner will reply within a day with dates and next steps.</p>}
      {error ? <p className="form-hint full">{error}</p> : null}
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
