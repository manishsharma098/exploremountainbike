import type { ReactNode } from 'react';
import Link from 'next/link';
import type { BodyBlock } from '@/data/blogTypes';
import { headingIndex } from '@/lib/prose';
import { Img } from '@/components/ui';

const linkRe = () => /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = linkRe();
  let last = 0;
  let match: RegExpExecArray | null;
  let n = 0;
  while ((match = re.exec(text))) {
    const index = match.index;
    if (index > last) out.push(text.slice(last, index));
    const href = match[2];
    if (href.startsWith('/') && !href.startsWith('//')) {
      out.push(<Link key={`${index}-${n}`} href={href}>{match[1]}</Link>);
    } else {
      out.push(match[0]);
    }
    last = index + match[0].length;
    n += 1;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function ArticleBody({ body }: { body: BodyBlock[] }) {
  const { ids } = headingIndex(body);
  return (
    <>
      {body.map((block, index) => {
        const key = ids[index] || `b${index}`;
        if (!('type' in block)) {
          return (
            <div key={key}>
              {block.h ? <h2 id={ids[index]}>{block.h}</h2> : null}
              <p><Rich text={block.p} /></p>
            </div>
          );
        }
        if (block.type === 'h2') return <h2 key={key} id={ids[index]}><Rich text={block.text} /></h2>;
        if (block.type === 'h3') return <h3 key={key} id={ids[index]}><Rich text={block.text} /></h3>;
        if (block.type === 'p') return <p key={key}><Rich text={block.text} /></p>;
        if (block.type === 'ul' || block.type === 'ol') {
          const List = block.type === 'ol' ? 'ol' : 'ul';
          return (
            <List key={key}>
              {block.items.map((item, i) => <li key={`${key}-${i}`}><Rich text={item} /></li>)}
            </List>
          );
        }
        return (
          <figure key={key}>
            <div className="article-figure">
              <Img k={block.k} alt={block.alt} sizes="(max-width: 809px) 100vw, 640px" />
            </div>
            {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          </figure>
        );
      })}
    </>
  );
}

export function ArticleToc({ body, extra = [] }: { body: BodyBlock[]; extra?: { id: string; text: string }[] }) {
  const items = [
    ...headingIndex(body).headings.filter((item) => item.level === 2),
    ...extra,
  ];
  if (items.length < 2) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <p>On this page</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>
        ))}
      </ol>
    </nav>
  );
}
