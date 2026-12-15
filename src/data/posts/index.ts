import { ADVENTURE_POSTS, adventuresEurope, chooseTrip, guidedOrSelf } from '@/data/posts/adventures';
import { DOLOMITES_POSTS, dolomitesGuide } from '@/data/posts/dolomites';
import { RETREAT_POSTS, retreats } from '@/data/posts/retreats';
import type { Blog } from '@/data/blogTypes';

/** Pillars first so the journal features the Dolomites guide and the homepage shows three clusters. */
export const GUIDE_POSTS: Blog[] = [
  dolomitesGuide,
  adventuresEurope,
  retreats,
  ...DOLOMITES_POSTS.filter((post) => post.slug !== dolomitesGuide.slug),
  ...ADVENTURE_POSTS.filter((post) => post.slug !== adventuresEurope.slug && post.slug !== guidedOrSelf.slug && post.slug !== chooseTrip.slug),
  guidedOrSelf,
  ...RETREAT_POSTS.filter((post) => post.slug !== retreats.slug),
  chooseTrip,
];
