import { useSyncExternalStore } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Desktop from '@/components/Desktop';
import Handheld from '@/components/Handheld';
import { awardCount, winBySlug, wins } from '@/data/wins';
import { SITE_URL } from '@/data/profile';

// Both layouts are in the served HTML and CSS shows the right one, so nothing jumps while the page loads.
// Once it is running, only the layout that fits stays mounted.
// Keep this query the same as the two in globals.css and the one in _document.js. The second half catches large phones on their side.
const NARROW = '(max-width: 899px), (max-height: 499px) and (pointer: coarse)';
const subscribe = (cb) => {
  const query = matchMedia(NARROW);
  query.addEventListener('change', cb);
  return () => query.removeEventListener('change', cb);
};
const useNarrow = () => useSyncExternalStore(subscribe, () => matchMedia(NARROW).matches, () => null);

// One page for "/" and "/wins/<slug>", so opening a project never reloads the desktop.
export default function Page() {
  const { query } = useRouter();
  const narrow = useNarrow();
  const slug = query.path?.[1] || null;
  const win = slug && winBySlug[slug];
  const p = win?.project;

  const title = win ? `${p?.name || win.event}, ${win.awards[0]} at ${win.event} | Liew Qi Jian` : 'Liew Qi Jian | Software builder';
  const description = win
    ? p?.summary || win.team.summary
    : `Computer Science student and software builder in Malaysia. ${wins.length} hackathon wins and ${awardCount} award placements, with recorded demos.`;
  const url = SITE_URL + (win ? `/wins/${slug}` : '');

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={SITE_URL + (win?.poster || '/og.png')} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      {narrow !== true && <div className="on-desktop"><Desktop slug={slug} /></div>}
      {narrow !== false && <div className="on-phone"><Handheld slug={slug} /></div>}
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: [{ params: { path: [] } }, ...wins.map((w) => ({ params: { path: ['wins', w.slug] } }))],
    fallback: false,
  };
}

export function getStaticProps() {
  return { props: {} };
}
