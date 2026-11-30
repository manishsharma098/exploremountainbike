'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ACTIVITIES, IMG, imgAlt } from '@/lib/data';

/* Framer Activities: thumb sits left of the name on hover / when open. Click expands info in place. */
export default function Activities() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="act-list">
      {ACTIVITIES.map((a) => {
        const isOpen = open === a.name;
        return (
          <div className={`act-row rv${isOpen ? ' open' : ''}`} key={a.name}>
            <button
              type="button"
              className="act-hit"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : a.name)}
            >
              <div className="act-name">
                <div className="act-thumb">
                  <Image src={IMG(a.img)} alt="" width={168} height={112} sizes="168px" quality={55} />
                </div>
                <div className="h-m">{a.name}</div>
              </div>
              <div className="act-meta">
                <p>{a.line}</p>
                <div className="pills">
                  <span className="trips-badge">{a.trips === 1 ? '1 trip' : `${a.trips} trips`}</span>
                </div>
              </div>
              <span className="act-go" aria-hidden="true">{isOpen ? '×' : '→'}</span>
            </button>
            <div className={`act-panel${isOpen ? ' on' : ''}`} aria-hidden={!isOpen}>
              <div className="act-panel-in">
                <div className="act-panel-im">
                  <Image src={IMG(a.img)} alt={imgAlt(a.img)} fill sizes="(max-width: 809px) 100vw, 360px" quality={62} className="cover" />
                </div>
                <div className="act-panel-tx">
                  <b>{a.name}</b>
                  <p>{a.line} Small groups, local guides, and routes we ride before you do.</p>
                  <div className="pills">
                    <span className="trips-badge">{a.trips === 1 ? '1 trip' : `${a.trips} trips`}</span>
                  </div>
                  <Link className="btn btn-lime btn-sm" href="/trips" onClick={(e) => e.stopPropagation()}>
                    See matching trips
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
