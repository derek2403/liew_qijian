import Head from 'next/head';
import { useRouter } from 'next/router';
import Desktop from '@/components/Desktop';
import { awardCount, winBySlug, wins } from '@/data/wins';
import { SITE_URL } from '@/data/profile';

// One page for "/" and "/wins/<slug>", so opening a project never reloads the desktop.
export default function Page() {
  const { query } = useRouter();
  const slug = query.path?.[1] || null;
  const win = slug && winBySlug[slug];
  const p = win?.project;

  const title = win ? `${p?.name || win.event}, ${win.awards[0]} at ${win.event} | Liew Qi Jian` : 'Liew Qi Jian | Software builder';
  const description = win
    ? p?.summary || `${win.awards.join(', ')} at ${win.event}, ${win.year}.`
    : `Computer Science student and software builder in Malaysia. ${wins.length} hackathon wins and ${awardCount} award placements, with recorded demos.`;
  const url = SITE_URL + (win ? `/wins/${slug}` : '');

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={SITE_URL + (p?.poster || '/og.png')} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <Desktop slug={slug} />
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
