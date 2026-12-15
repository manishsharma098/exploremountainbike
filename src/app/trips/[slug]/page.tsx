import { notFound } from 'next/navigation';
import LiveTrip from '@/components/LiveTrip';
import { LIVE_TOURS, displayTitle, liveBySlug, liveCategoryLabels, livePlace } from '@/lib/liveTours';
import { pageMeta } from '@/lib/seo';

type Params = { params: { slug: string } };

export const generateStaticParams = () => LIVE_TOURS.map((t) => ({ slug: t.slug }));

export const generateMetadata = ({ params }: Params) => {
  const live = liveBySlug(params.slug);
  if (!live) return {};
  const title = displayTitle(live.title);
  const place = livePlace(live);
  const kind = liveCategoryLabels(live).slice(0, 2).join(' and ');
  const description = [title, place, live.duration, kind].filter(Boolean).join('. ') + '. Book on the operator page.';
  return pageMeta(
    `/trips/${live.slug}`,
    title,
    description,
    live.image ? { url: live.image, alt: title } : undefined,
  );
};

export default function Trip({ params }: Params) {
  const live = liveBySlug(params.slug);
  if (!live) notFound();
  return <LiveTrip t={live} />;
}
