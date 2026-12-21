'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { SendOff } from '@/components/signs/sendoff';
import './home.css';

/**
 * What every page of the redesign shares, laid out like the reference Nathan
 * picked: a plain row of links on the paper, centred over a rule that runs
 * the width of the page, one of his GIFs as a picture in the column under
 * them (Home has its ribbon beside the words instead), and the words under
 * that, and at the foot of Art and Projects, the paper plane from the old
 * home over a line of its own. Going from page to page, the line under the tab glides to the next
 * one and the new page drops in (View Transitions, home.css).
 */

type Page = 'home' | 'work' | 'projects' | 'art' | 'chess' | 'contact';
const NAV: { page: Page; label: string; href: string }[] = [
  { page: 'home', label: 'Home', href: '/' },
  { page: 'work', label: 'Work', href: '/work/' },
  { page: 'projects', label: 'Projects', href: '/projects/' },
  { page: 'art', label: 'Art', href: '/art/' },
  { page: 'chess', label: 'Chess', href: '/chess/' },
  { page: 'contact', label: 'Contact', href: '/contact/' },
];

/**
 * The banners, each a loop in public/banner: Nathan's drawings of fine lines
 * with their off-white ground divided out (work/ref/wave-encode.mjs), so
 * they lie on the paper with no box, as Home's ribbon does. On Work,
 * Downloads/Infinity Ribbon.gif, whole; on Projects, Downloads/Braided Wave
 * Packet.gif, flattened to two thirds of its height; on
 * Art, Downloads/Interference Ribbon.gif.
 */
const BANNERS = {
  infinity: { src: '/banner/infinity', look: 'is-drawing is-infinity' },
  wave: { src: '/banner/wave', look: 'is-drawing is-wave' },
  interference: { src: '/banner/interference', look: 'is-drawing is-interference' },
};
type Banner = keyof typeof BANNERS;

/**
 * One of Nathan's GIFs as a loop that plays on any screen. `src` names four
 * files by their shared start: .webp, the first frame, which is in the HTML;
 * .webm and .mp4, the loop as a video, which takes over once the page runs;
 * and -anim.webp, the loop as an animated picture, for when the phone will
 * not play the video (an iPhone in Low Power Mode refuses all video
 * autoplay, and showed its big play button, which a banner did not even let
 * you press): pictures animate there. With reduced motion, only the first
 * frame.
 */
export function Loop({ src, className, position = '50% 50%' }: { src: string; className: string; position?: string }) {
  const [mode, setMode] = useState<'still' | 'video' | 'picture'>('still');
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setMode('video');
  }, []);
  // muted as an attribute as well as a property (React only sets the
  // property, and iOS Safari judges autoplay by the attribute), then started
  // by hand, so a refusal can be caught
  const start = useCallback((v: HTMLVideoElement | null) => {
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.play()?.catch((e: unknown) => {
      // refused; not an AbortError, which only means the video left the page
      if (e instanceof DOMException && e.name === 'NotAllowedError') setMode('picture');
    });
  }, []);
  return mode === 'video' ? (
    <video
      ref={start}
      className={`nw-loop ${className}`}
      style={{ objectPosition: position }}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
      aria-hidden="true"
      poster={`${src}.webp`}
    >
      <source src={`${src}.webm`} type="video/webm" />
      {/* the last file failing means neither plays here (the browser
          only waits, play() is never refused) */}
      <source src={`${src}.mp4`} type="video/mp4" onError={() => setMode('picture')} />
    </video>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`nw-loop ${className}`}
      // the animated picture is the bigger file: the first frame, already
      // here, shows behind it (cropped the same way) until it arrives
      style={
        mode === 'picture'
          ? { objectPosition: position, background: `url(${src}.webp) ${position} / cover no-repeat` }
          : { objectPosition: position }
      }
      src={`${src}${mode === 'picture' ? '-anim' : ''}.webp`}
      alt=""
      aria-hidden="true"
    />
  );
}

/**
 * How many people have visited the site, all pages together, under the
 * send-off: GoatCounter's count (app/layout.tsx, nward.goatcounter.com), read
 * from the public total it serves once "allow using the visitor counter" is
 * ticked in its settings; it refreshes every few hours. Nothing shows until
 * the number arrives, or if it never does (switched off, or a blocker).
 */
function Viewers() {
  const [count, setCount] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    // asked of GoatCounter each time (it answers from its own cache), so a
    // refusal kept from before the setting was ticked does not hide it
    fetch('https://nward.goatcounter.com/counter/TOTAL.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: string } | null) => {
        // it groups the digits its own way ("1 234" or "1,234"): set with commas
        const n = Number(String(d?.count ?? '').replace(/\D/g, ''));
        if (live && n > 0) setCount(n.toLocaleString('en-US'));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return count ? <p className="nw-viewers">Viewers: {count}</p> : null;
}

/** which banner a page wears, if any: none on Home (its ribbon is beside the words) or on Chess, which is all about the board */
export function Shell({ page, banner = false, sendoff = false, children }: { page: Page; banner?: Banner | false; sendoff?: boolean; children: ReactNode }) {
  return (
    <div className="nw" id="top">
      <header className="nw-head">
        <nav className="nw-nav" aria-label="Site">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} aria-current={n.page === page ? 'page' : undefined}>
              {n.label}
              {/* the line under the page you are on: its own element, so a
                  page switch can glide it to the next tab (home.css) */}
              {n.page === page && <span className="nw-tab-bar" aria-hidden="true" />}
            </a>
          ))}
        </nav>
        {banner && (
          <div className="nw-col nw-banner-row">
            <div className={`nw-banner ${BANNERS[banner].look}`}>
              <Loop src={BANNERS[banner].src} className="nw-banner-media" />
            </div>
          </div>
        )}
      </header>
      <main>
        {children}
        {sendoff && (
          <footer className="nw-sendoff">
            <SendOff />
            <p>In search of greatness</p>
            <Viewers />
          </footer>
        )}
      </main>
    </div>
  );
}
