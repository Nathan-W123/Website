'use client';

import { Fragment } from 'react';
import { Shell } from './chrome';

/**
 * Work, after the reference's Work page: a line down the left with a dot at
 * each role, the dates, where and then the role (Nathan's order), and a few
 * lines on what was done.
 * Taken from Nathan's resume (Downloads/NW.Resume.pdf, November 2026),
 * nothing added, and kept to a line or two without figures, as the reference
 * does; a role still to come first, then the current one, then the rest by
 * when they ended (the reference's order). MESA's dates are from Nathan, not
 * the resume, and so are SpaceX (incoming), the Stuchebrukhov group (since
 * December 2026), the Crabtree group's end (November 2026) and the Sewer
 * District's start (May 2025, not the resume's Oct 2023). SpaceX has no
 * lines yet; the Stuchebrukhov group's line is Nathan's own, and so is its
 * paper, authors in his order (December 2026, not yet published). A role
 * that became a project links to its write-up on Projects (`project`, its id
 * there), which opens it.
 */
/** a paper that came of a role, cited as chemists do (ACS): the authors in
 *  order, then the title and where it stands */
type Paper = { authors: string[]; title: string; status: string };
type Role = { when?: string; role: string; at: string; what?: string; project?: string; paper?: Paper };

/** Nathan, as a paper names him: set in bold among its authors */
const ME = 'Ward, N.';

const WORK: Role[] = [
  {
    when: 'Incoming · Spring 2027',
    role: 'Supercompute Engineer Intern',
    at: 'SpaceX',
  },
  {
    when: 'Dec 2026 – Present',
    role: 'Applied Machine Learning and Theoretical Physics Research',
    at: 'Stuchebrukhov Group (UCD)',
    what: 'Exploring the application of neural networks and theoretical physics to model biological cellular energy production processes.',
    paper: {
      authors: ['Wang, P.', 'Lee, J.', 'Anreddy, K.', 'Leontyev, I.', ME, 'Stuchebrukhov, A.'],
      title: 'Neural Network Model Reveals Missing Hydration Sites in Low-Resolution Cryo-EM Structures of Respiratory Complex I',
      status: 'Under review, 2026',
    },
  },
  {
    when: 'Apr 2026 – Nov 2026',
    role: 'Applied Quantum Mechanics Research',
    at: 'Crabtree Group (UCD)',
    what:
      'Developed a method to find optimized molecular structures for sparse experimental datasets by combining spectroscopy with quantum mechanics through a joint objective minimization.',
    project: 'quantize',
  },
  {
    when: 'Jun 2026 – Sep 2026',
    role: 'Industrial Engineer Intern',
    at: 'Pacific Coast Producers',
    what:
      'Applied process analysis and PLC controls to line redesign for downtime reduction.',
  },
  {
    when: 'May 2025 – Jun 2026',
    role: 'Data Engineer Intern',
    at: 'Sacramento Area Sewer District',
    what:
      "Developed internal tools for the district's infrastructure, streamlining project efficiency and performance.",
  },
  {
    when: 'Sep 2024 – May 2025',
    role: 'Tutor',
    at: 'MESA',
    what: 'Tutored students in quantum mechanics, differential equations, organic chemistry and electromagnetism.',
  },
];

export function Work() {
  return (
    <Shell page="work" banner="infinity">
      <section className="nw-col nw-section" aria-labelledby="nw-work">
        <h1 id="nw-work">Work</h1>
        <p className="nw-lede">See what I&apos;ve been up to.</p>
        <ol className="nw-timeline">
          {WORK.map((w) => (
            <li key={w.at}>
              {w.when && <p className="nw-when">{w.when}</p>}
              <h2 className="nw-role">
                {w.at} · {w.role}
              </h2>
              {w.what && (
                <p className="nw-what">
                  {w.what}
                  {w.project && (
                    <>
                      {' '}
                      <a className="nw-xref" href={`/projects/#${w.project}`}>
                        See project
                      </a>
                    </>
                  )}
                </p>
              )}
              {w.paper && (
                <p className="nw-paper">
                  {w.paper.authors.map((a, i) => (
                    <Fragment key={a}>
                      {i > 0 && '; '}
                      {a === ME ? <strong>{a}</strong> : a}
                    </Fragment>
                  ))}{' '}
                  <span className="nw-paper-title">{w.paper.title}.</span> {w.paper.status}.
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
