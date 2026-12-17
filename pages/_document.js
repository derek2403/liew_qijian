import { Head, Html, Main, NextScript } from 'next/document';

// Runs before the first paint, so neither the saved pattern nor the startup screen flickers in late.
const BEFORE_PAINT = `(function () {
  var root = document.documentElement;
  try {
    var p = localStorage.getItem('pattern');
    if (p) root.dataset.pattern = p;
    if (location.pathname === '/' && /^#(wins|about|contact)$/.test(location.hash)) root.dataset.tab = location.hash.slice(1);
    if (matchMedia('(max-width: 899px), (max-height: 499px) and (pointer: coarse)').matches || location.pathname !== '/' || sessionStorage.getItem('started') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('started', '1');
  } catch (e) { return; }
  root.classList.add('is-starting');
  var done = function () { root.classList.remove('is-starting'); removeEventListener('pointerdown', done, true); removeEventListener('keydown', done, true); };
  addEventListener('pointerdown', done, true);
  addEventListener('keydown', done, true);
  setTimeout(done, 1900);
})()`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preload" href="/fonts/corgi.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/corgi-text.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#dddddd" />
      </Head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
