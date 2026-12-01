'use client';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import type { DateRange } from 'react-day-picker';
import { fmtPrice } from '@/lib/data';
import { BookCalendar } from './BookCalendar';
import { Arrow } from './ui';

export type TripDate = { start: string; end: string; spots: number };

type Hold = { tripSlug: string; dateStart: string; dateEnd: string; guests: number; at: number };

type Ctx = {
  openBook: (dateStart?: string) => void;
  hold: Hold | null;
  isDateHeld: (dateStart: string) => boolean;
};

const STORAGE_KEY = 'explore-trip-holds';

const TripBookCtx = createContext<Ctx>({
  openBook: () => {},
  hold: null,
  isDateHeld: () => false,
});

function readHolds(): Hold[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHold(hold: Hold) {
  const next = readHolds().filter((h) => h.tripSlug !== hold.tripSlug);
  next.push(hold);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

function formatLabel(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function defaultRange(days: number): DateRange {
  const from = new Date();
  from.setHours(12, 0, 0, 0);
  from.setDate(from.getDate() + 21);
  const to = new Date(from);
  to.setDate(to.getDate() + Math.max(days - 1, 0));
  return { from, to };
}

export function useTripBook() {
  return useContext(TripBookCtx);
}

export function BookButton({
  date,
  className,
  children,
  disabled,
}: {
  date?: string;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
}) {
  const { openBook, hold } = useTripBook();
  if (hold) {
    return (
      <button type="button" className={className} disabled>
        {date && hold.dateStart === date ? 'Held' : 'Spot held'}
      </button>
    );
  }
  return (
    <button type="button" className={className} disabled={disabled} onClick={() => openBook(date)}>
      {children}
    </button>
  );
}

type Props = {
  tripName: string;
  tripSlug: string;
  destName: string;
  price: number;
  days: number;
  dates: TripDate[];
  children: ReactNode;
};

export function TripBook({ tripName, tripSlug, destName, price, days, dates, children }: Props) {
  const [hold, setHold] = useState<Hold | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<'set' | 'custom'>('set');
  const [dateStart, setDateStart] = useState(dates.find((d) => d.spots > 0)?.start || dates[0]?.start || '');
  const [range, setRange] = useState<DateRange | undefined>(() => defaultRange(days));
  const [guests, setGuests] = useState(2);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const existing = readHolds().find((h) => h.tripSlug === tripSlug) || null;
    setHold(existing);
    setReady(true);
    if (existing) {
      setDateStart(existing.dateStart);
      setGuests(existing.guests);
      setSent(true);
    }
  }, [tripSlug]);

  const liveDates = useMemo(
    () =>
      dates.map((d) => {
        if (hold && hold.dateStart === d.start) return { ...d, spots: Math.max(0, d.spots - hold.guests) };
        return d;
      }),
    [dates, hold],
  );

  const selectedSet = liveDates.find((d) => d.start === dateStart) || liveDates.find((d) => d.spots > 0) || liveDates[0];
  const customValid = !!(range?.from && range?.to);
  const selection =
    mode === 'custom'
      ? customValid && range.from && range.to
        ? { start: formatLabel(range.from), end: formatLabel(range.to), spots: 8 }
        : null
      : selectedSet && selectedSet.spots > 0
        ? selectedSet
        : null;
  const total = price * guests;

  const openBook = useCallback(
    (start?: string) => {
      if (hold) {
        setStep(2);
        setSent(true);
        setOpen(true);
        return;
      }
      if (start) {
        setMode('set');
        setDateStart(start);
      }
      setStep(0);
      setSent(false);
      setOpen(true);
    },
    [hold],
  );

  const isDateHeld = useCallback((start: string) => !!hold && hold.dateStart === start, [hold]);
  const value = useMemo(() => ({ openBook, hold, isDateHeld }), [openBook, hold, isDateHeld]);

  useEffect(() => {
    if (!ready || typeof window === 'undefined') return;
    if (window.location.hash === '#book') openBook();
  }, [ready, openBook]);

  useEffect(() => {
    document.documentElement.classList.toggle('book-open', open);
    return () => document.documentElement.classList.remove('book-open');
  }, [open]);

  const close = () => setOpen(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity() || !selection) return;
    const nextHold: Hold = {
      tripSlug,
      dateStart: selection.start,
      dateEnd: selection.end,
      guests,
      at: Date.now(),
    };
    saveHold(nextHold);
    setHold(nextHold);
    setSent(true);
    setStep(2);
  };

  return (
    <TripBookCtx.Provider value={value}>
      {children}

      <div className="trip-book-bar">
        <div className="trip-book-bar-inner">
          <div>
            <strong>{fmtPrice(price)}</strong>
            <span>
              {hold
                ? `Spot held · ${hold.dateStart} · ${hold.guests} guest${hold.guests > 1 ? 's' : ''}`
                : `from / person · ${days} days`}
            </span>
          </div>
          {hold ? (
            <button type="button" className="btn btn-ink" onClick={() => openBook()}>
              View hold
            </button>
          ) : (
            <button type="button" className="btn btn-lime" onClick={() => openBook()}>
              Book this ride <Arrow />
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="book-sheet" role="dialog" aria-modal="true" aria-label={`Book ${tripName}`}>
          <button type="button" className="book-sheet-backdrop" aria-label="Close" onClick={close} />
          <div className="book-sheet-panel">
            <div className="book-sheet-head">
              <div>
                <p className="small">{destName}</p>
                <h2 className="h-s">{tripName}</h2>
              </div>
              <button type="button" className="book-sheet-x" aria-label="Close" onClick={close}>×</button>
            </div>

            {!hold && (
              <div className="book-steps">
                <span className={step === 0 ? 'on' : ''}>1 · When & who</span>
                <span className={step === 1 ? 'on' : ''}>2 · Your details</span>
                <span className={step === 2 ? 'on' : ''}>3 · Done</span>
              </div>
            )}

            {step === 0 && !hold && (
              <div className="book-sheet-body">
                <p className="book-lead">Pick a set departure, or choose your own dates. We hold the spot free for a week.</p>

                <div className="book-mode">
                  <button type="button" className={mode === 'set' ? 'on' : ''} onClick={() => setMode('set')}>
                    Set departures
                  </button>
                  <button type="button" className={mode === 'custom' ? 'on' : ''} onClick={() => setMode('custom')}>
                    My dates
                  </button>
                </div>

                {mode === 'set' ? (
                  <div className="book-dates">
                    {liveDates.map((d) => {
                      const full = d.spots <= 0;
                      return (
                        <label key={d.start} className={`book-date ${dateStart === d.start ? 'on' : ''} ${full ? 'full' : ''}`}>
                          <input
                            type="radio"
                            name="date"
                            value={d.start}
                            disabled={full}
                            checked={dateStart === d.start}
                            onChange={() => setDateStart(d.start)}
                          />
                          <span className="book-date-range">{d.start} → {d.end}</span>
                          <span className="pill pill-sm">{full ? 'Full' : `${d.spots} spots`}</span>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <BookCalendar range={range} onChange={setRange} suggestedDays={days} />
                )}

                <div className="book-guests">
                  <span>Guests</span>
                  <div className="book-guests-ctrl">
                    <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
                    <strong>{guests}</strong>
                    <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(8, g + 1))}>+</button>
                  </div>
                </div>
                <div className="book-sheet-foot">
                  <div>
                    <b>{fmtPrice(total)}</b>
                    <span>est. · {guests} × {fmtPrice(price)}</span>
                  </div>
                  <button type="button" className="btn btn-lime" disabled={!selection} onClick={() => setStep(1)}>
                    Continue <Arrow />
                  </button>
                </div>
              </div>
            )}

            {step === 1 && !hold && selection && (
              <form className="book-sheet-body book-form" onSubmit={submit} noValidate>
                <p className="book-lead">
                  {selection.start} → {selection.end} · {guests} guest{guests > 1 ? 's' : ''}
                  {mode === 'custom' ? ' · private dates' : ''}. No payment now — a planner confirms next.
                </p>
                <input type="hidden" name="trip" value={tripSlug} />
                <input type="hidden" name="when" value={`${selection.start} → ${selection.end}`} />
                <label>Name<input name="name" placeholder="Maria Lindgren" required /></label>
                <label>Email<input name="email" type="email" placeholder="you@email.com" required /></label>
                <label>Phone<input name="phone" type="tel" placeholder="+41 79 000 00 00" /></label>
                <label>Anything else<textarea name="msg" placeholder="Bike hire, room share, fitness level…" rows={3} /></label>
                <div className="book-sheet-foot">
                  <button type="button" className="btn btn-line" onClick={() => setStep(0)}>Back</button>
                  <button type="submit" className="btn btn-lime">Hold this spot <Arrow /></button>
                </div>
              </form>
            )}

            {(step === 2 || hold) && (sent || hold) && (
              <div className="book-sheet-body book-done">
                <h3 className="h-s">Spot held.</h3>
                <p>
                  You already hold this ride
                  {hold ? ` for ${hold.dateStart} → ${hold.dateEnd} (${hold.guests} guest${hold.guests > 1 ? 's' : ''})` : ''}.
                  A planner will reply within a day. No second booking needed on this trip.
                </p>
                <button type="button" className="btn btn-ink" onClick={close}>Back to the ride</button>
              </div>
            )}
          </div>
        </div>
      )}
    </TripBookCtx.Provider>
  );
}
