import type { BodyBlock, Blog } from '@/data/blogTypes';

const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

export const plain = (text: string) => text.replace(LINK_RE, '$1');

export const slugify = (text: string) =>
  plain(text)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

type Heading = { id: string; text: string; level: 2 | 3 };

const headingOf = (block: BodyBlock): { text: string; level: 2 | 3 } | null => {
  if ('type' in block) {
    if (block.type === 'h2' || block.type === 'h3') return { text: block.text, level: block.type === 'h2' ? 2 : 3 };
    return null;
  }
  if (block.h) return { text: block.h, level: 2 };
  return null;
};

/** Stable ids for h2/h3, including legacy note headings. */
export const headingIndex = (body: BodyBlock[]) => {
  const used = new Map<string, number>();
  const headings: Heading[] = [];
  const ids: string[] = [];
  body.forEach((block) => {
    const heading = headingOf(block);
    if (!heading) {
      ids.push('');
      return;
    }
    const base = slugify(heading.text) || 'section';
    const n = (used.get(base) || 0) + 1;
    used.set(base, n);
    const id = n === 1 ? base : `${base}-${n}`;
    ids.push(id);
    headings.push({ id, text: plain(heading.text), level: heading.level });
  });
  return { ids, headings };
};

export const wordCount = (blog: Pick<Blog, 'body' | 'faqs'>) => {
  const parts: string[] = [];
  for (const block of blog.body) {
    if ('type' in block) {
      if (block.type === 'p' || block.type === 'h2' || block.type === 'h3') parts.push(block.text);
      if (block.type === 'ul' || block.type === 'ol') parts.push(block.items.join(' '));
      if (block.type === 'img' && block.caption) parts.push(block.caption);
    } else {
      if (block.h) parts.push(block.h);
      parts.push(block.p);
    }
  }
  for (const faq of blog.faqs || []) parts.push(faq.q, faq.a);
  return plain(parts.join(' ')).split(/\s+/).filter(Boolean).length;
};

export const readingMinutes = (blog: Pick<Blog, 'body' | 'faqs'>) =>
  Math.max(1, Math.round(wordCount(blog) / 220));
