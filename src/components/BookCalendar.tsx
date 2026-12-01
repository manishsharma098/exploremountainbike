'use client';
import { DayPicker, type DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';

type Props = {
  range: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
  suggestedDays: number;
};

export function BookCalendar({ range, onChange, suggestedDays }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="book-cal">
      <DayPicker
        mode="range"
        selected={range}
        onSelect={onChange}
        disabled={{ before: today }}
        numberOfMonths={1}
        defaultMonth={range?.from || today}
        weekStartsOn={1}
      />
      <p className="book-custom-note">
        {range?.from && range?.to
          ? `${range.from.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} → ${range.to.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`
          : range?.from
            ? 'Now pick the end date'
            : `Tap a start date, then an end · about ${suggestedDays} days suggested`}
      </p>
    </div>
  );
}
