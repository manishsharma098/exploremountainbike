/** Shared blog types. Posts import this file so they do not import the blog index. */

export type RichBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'img'; k: string; alt: string; caption?: string };

/** Older notes use this shape. The article renderer accepts both. */
export type LegacyBlock = { h?: string; p: string };

export type BodyBlock = RichBlock | LegacyBlock;

export type ClusterId = 'dolomites' | 'adventures' | 'retreats';

export type Faq = { q: string; a: string };

export type Blog = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  cat: string;
  date: string;
  /** Shown when a guide was revised. */
  updated?: string;
  img: string;
  imageAlt?: string;
  /** Destination slugs this post should link to. */
  places?: string[];
  cluster?: ClusterId;
  faqs?: Faq[];
  body: BodyBlock[];
};

export const h2 = (text: string): RichBlock => ({ type: 'h2', text });
export const h3 = (text: string): RichBlock => ({ type: 'h3', text });
export const p = (text: string): RichBlock => ({ type: 'p', text });
export const ul = (items: string[]): RichBlock => ({ type: 'ul', items });
export const ol = (items: string[]): RichBlock => ({ type: 'ol', items });
export const figure = (k: string, alt: string, caption?: string): RichBlock => ({ type: 'img', k, alt, caption });
