import { notFound } from 'next/navigation';
import LiveTrip from '@/components/LiveTrip';
import { LIVE_TOURS, displayTitle, liveBySlug, livePlace } from '@/lib/liveTours';

type Params = { params: { slug: string } };

export const generateStaticParams = () => LIVE_TOURS.map((t) => ({ slug: t.slug }));

export const generateMetadata = ({ params }: Params) => {
  const live = liveBySlug(params.slug);
  if (!live) return {};
  const title = displayTitle(live.title);
  return { title, description: `${title}${livePlace(live) ? ` in ${livePlace(live)}` : ''}.` };
};

export default function Trip({ params }: Params) {
  const live = liveBySlug(params.slug);
  if (!live) notFound();
  return <LiveTrip t={live} />;
}
