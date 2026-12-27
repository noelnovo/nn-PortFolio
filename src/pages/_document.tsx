import {Head, Html, Main, NextScript} from 'next/document';

// next/document <Head /> vs next/head <Head />
//
// next/document Head is rendered once on the server. This is different from next/head which will
// rebuild the next/head fields each time it's called, and won't overwrite next/document's Head.

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        {/* google translate breaks react:
          - https://github.com/facebook/react/issues/11538
          - https://bugs.chromium.org/p/chromium/issues/detail?id=872770 */}
        <meta content="notranslate" name="google" />
        <link as="font" crossOrigin="anonymous" href="/fonts/ibm-plex-sans-400.woff2" rel="preload" type="font/woff2" />
        <link href="/favicon.ico?v=3" rel="icon" sizes="32x32" />
        <link href="/icon.svg?v=3" rel="icon" type="image/svg+xml" />
        <link href="/apple-touch-icon.png?v=3" rel="apple-touch-icon" />
        <link href="/site.webmanifest?v=3" rel="manifest" />
        <meta content="#131114" name="theme-color" />
      </Head>
      <body className="bg-ink">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
