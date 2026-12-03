'use client';

import { Shell } from './chrome';

/**
 * Work, after the reference's Work page: a line down the left with a dot at
 * each role, the dates, where and then the role (Nathan's order), and a few
 * lines on what was done.
 * Taken from Nathan's resume (Downloads/NW.Resume.pdf, November 2026),
 * nothing added, and kept to a line or two without figures, as the reference
 * does; the roles still to come first (the later start on top), then the
 * current one, then the rest by when they ended (the reference's order).
 * MESA's dates are from Nathan, not the resume, and so are the two incoming
 * roles (December 2026): SpaceX, with no lines yet, and the Stuchebrukhov
 * group, its line from what Nathan said he will do there and the group's page
 * (chemistry.ucdavis.edu/node/701). A role that became a project links to
 * its write-up on Projects (`project`, its id there), which opens it.
 */
type Role = { when?: string; role: string; at: string; what?: string; project?: string };

const WORK: Role[] = [
  {
    when: 'Incoming · Spring 2027',
    role: 'Starbase Supercompute Engineer Intern',
    at: 'SpaceX',
  },
  {
    when: 'Incoming · Winter 2027',
    role: 'Theoretical Biophysics Research',
    at: 'UC Davis Stuchebrukhov Group',
    what:
      'Will explore applications of quantum mechanics and molecular dynamics to biological systems, in a group working out, atom by atom, how cells make energy.',
  },
  {
    when: 'Apr 2026 – Present',
    role: 'Quantum Mechanics Research',
    at: 'UC Davis Crabtree Group',
    what:
      "Developing a method that pins down molecular structures when lab data alone can't by combining rotational spectroscopy with quantum chemistry.",
    project: 'quantize',
  },
  {
    when: 'Jun 2026 – Sep 2026',
    role: 'Industrial Engineer Intern',
    at: 'Pacific Coast Producers',
    what:
      'Ran time studies and root-cause analysis to find the top loss drivers on a production line, and implemented long-term fixes.',
  },
  {
    when: 'Oct 2023 – Jun 2026',
    role: 'Software Engineering Intern',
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
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
