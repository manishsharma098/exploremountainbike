'use client';
import { useMemo, useState } from 'react';
import { LiveTourCard } from '@/components/ui';
import {
  LIVE_TOURS,
  TOUR_FILTERS,
  tourMatchesFilter,
  type TourFilterId,
} from '@/lib/liveTours';

export default function TripsBrowse() {
  const [filter, setFilter] = useState<TourFilterId>('all');
  const [q, setQ] = useState('');

  const tours = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return LIVE_TOURS.filter((t) => {
      if (!tourMatchesFilter(t, filter)) return false;
      if (!needle) return true;
      const hay = `${t.title} ${t.city} ${t.country}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [filter, q]);

  return (
    <div className="trips-browse">
      <div className="trips-tools">
        <div className="trips-cats" role="tablist" aria-label="Tour categories">
          {TOUR_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={filter === f.id ? 'on' : ''}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="trips-search">
          <span className="sr-only">Search tours</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search city or tour"
            type="search"
          />
        </label>
      </div>

      <p className="trips-count">
        {tours.length} tour{tours.length === 1 ? '' : 's'}
        {filter !== 'all' ? ` · ${TOUR_FILTERS.find((f) => f.id === filter)?.label}` : ''}
      </p>

      {tours.length ? (
        <div className="trip-grid">{tours.map((t) => <LiveTourCard key={t.slug} t={t} />)}</div>
      ) : (
        <p className="trips-empty">No tours in this filter. Try another category or clear search.</p>
      )}
    </div>
  );
}
