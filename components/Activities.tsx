'use client';
import Link from 'next/link';
import { ACTIVITIES, IMG } from '@/lib/data';
import { Thrill } from './ui';

/* Framer Activities: thumb sits in the row, left of the name, on hover. */
export default function Activities() {
  return (
    <div className="act-list">
      {ACTIVITIES.map((a) => (
        <Link className="act-row rv" href="/experiences" key={a.name}>
          <div className="act-name">
            <div className="act-thumb">
              <img src={IMG(a.img)} alt="" width={168} height={112} decoding="async" />
            </div>
            <div className="h-m">{a.name}</div>
          </div>
          <div className="act-meta">
            <p>{a.line}</p>
              <div className="pills"><Thrill n={a.thrill} /><span className="trips-badge">{a.trips === 1 ? '1 trip' : `${a.trips} trips`}</span></div>
          </div>
          <span className="act-go" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}
