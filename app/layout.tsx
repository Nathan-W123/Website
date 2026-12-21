import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// shipped with the repo, not fetched at build time; see app/page.tsx
const geistSans = localFont({
  src: [
    { path: './fonts/geist-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/geist-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/geist-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-geist-sans',
});

const geistMono = localFont({
  src: './fonts/geist-mono-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-geist-mono',
});

// the site's one face, EB Garamond: the variable upright, 400-800, Latin
// (work/ref/fetch-garamond.mjs). On <html>, so the zoomed pictures, drawn
// outside the page, have it too.
const garamond = localFont({
  src: './fonts/eb-garamond-var.woff2',
  weight: '400 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-garamond',
  adjustFontFallback: 'Times New Roman',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nateward.me'),
  title: 'Nathan W.',
  description: 'Nathan Ward — engineer and artist. Simulators, solvers and neural networks; hand-painted shoes and drawings.',
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon.svg?v=3', type: 'image/svg+xml' }, { url: '/favicon.ico?v=3', sizes: '16x16 32x32 48x48' }],
    apple: '/apple-touch-icon.png?v=3',
  },
  // The picture a sent link shows is Home's ribbon with the name over it,
  // drawn by scripts/og-image.mjs (npm run og). When it changes, bump ?v=
  // here (both places) so apps that keep old previews fetch the new one.
  openGraph: {
    title: 'Nathan W.',
    description: 'Engineer and artist. Simulators, solvers and neural networks; hand-painted shoes and drawings.',
    url: '/',
    siteName: 'Nathan W.',
    type: 'website',
    images: [{ url: '/og.png?v=6', type: 'image/png', width: 1200, height: 630, alt: 'Nathan Ward, in EB Garamond, over a morphing ribbon of fine grey lines' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan W.',
    description: 'Engineer and artist. Simulators, solvers and neural networks; hand-painted shoes and drawings.',
    images: ['/og.png?v=6'],
  },
};

// The HTML is the home page, so a visit that comes straight to About or
// Contact (the NFC tag opens Contact) used to show home until the script
// loaded, and then the sheet rose over it. This runs before anything is
// drawn and marks the page the address asks for; the copies of About and
// Contact that ship in the HTML show by it until the script takes over
// (.sg-boot in components/signs). It follows the address until then too.
// It also measures the scrollbar gutter the pages keep (overflow auto with
// scrollbar-gutter: stable, as on .sg-page--plain), which the nav bar stops
// short of (--sbw); left to the script, the bar was drawn full width and
// then narrowed once the script had measured it.
// On a visit straight to Contact it asks for the puzzle's four KaTeX fonts
// at once (components/signs/katex-fonts.css), so they arrive with the
// stylesheets and the formula is whole in the first frame. On a visit
// straight to About or Contact it also asks for that page's art's first
// frame, which the copy on show draws from the first paint.
// Only the old site needed it, and it is no longer routed (it lived at / and
// briefly at /classic): on every page now it stops at once.
const BOOT =
  "(function(){if(location.pathname.indexOf('/classic')!==0)return;var d=document.documentElement;function s(){var p=location.hash.slice(1).split('/').filter(Boolean)[0];" +
  "if(p==='about'||p==='contact')d.setAttribute('data-boot',p);else d.removeAttribute('data-boot')}" +
  "s();window.__sgBoot=s;addEventListener('hashchange',s);" +
  "if(d.getAttribute('data-boot')==='contact')['Main-Regular','Math-Italic','Size2-Regular','Size4-Regular'].forEach(function(n){" +
  "var l=document.createElement('link');l.rel='preload';l.as='font';l.type='font/woff2';l.crossOrigin='anonymous';" +
  "l.href='/fonts/katex/KaTeX_'+n+'.woff2';document.head.appendChild(l)});" +
  "var a={about:'/about/ribbon.webp',contact:'/contact/infinity.webp'}[d.getAttribute('data-boot')];" +
  "if(a){var i=document.createElement('link');i.rel='preload';i.as='image';i.href=a;i.setAttribute('fetchpriority','high');document.head.appendChild(i)}" +
  "var t=document.createElement('div');t.style.cssText='position:absolute;top:-200px;width:100px;height:100px;overflow-y:auto;scrollbar-gutter:stable';" +
  "d.appendChild(t);var g=t.offsetWidth-t.clientWidth;d.removeChild(t);d.style.setProperty('--sbw',g+'px')})();";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // the head script adds data-boot before React sees the page
    <html lang="en" className={garamond.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        {/* visitor counts, read at nward.goatcounter.com: one count per page
            loaded (every link here loads a page), no cookies, nothing on
            localhost; a browser visiting /#toggle-goatcounter stops counting
            itself */}
        <script data-goatcounter="https://nward.goatcounter.com/count" async src="https://gc.zgo.at/count.js" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
