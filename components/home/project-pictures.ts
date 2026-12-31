/**
 * Where each project's pictures sit in its write-up: a chip goes in right
 * after the phrase the pictures show (before any full stop or comma that
 * follows it), and opens into those pictures. `shots` are indices into the
 * project's gallery (components/signs/gallery.ts), one to three a chip, and
 * every picture of every project is placed somewhere. Phrases are copied
 * from the write-ups (components/signs/studies.ts); one that is not found
 * is skipped (the page warns in development).
 */
export type Place = { after: string; shots: number[] };

export const PLACES: Record<string, Place[]> = {
  machina: [
    { after: 'different from the target shape', shots: [0] },
    { after: 'with Newton iterations', shots: [3] },
    { after: 'On eight held-out parts', shots: [2, 1] },
  ],
  siege: [
    { after: 'timing its counters', shots: [0] },
    { after: 'both masked for legality', shots: [1, 2] },
    { after: 'the five most common deck archetypes', shots: [3] },
  ],
  // the pictures are all of the first version (the 6x128 net on human games):
  // its policy's choices, its training log, and it playing itself with alpha-beta
  gambit: [
    { after: '2400+ rated bullet games', shots: [2, 3] },
    { after: "played the human's move 48.2% of the time", shots: [1] },
    { after: "the first version's alpha-beta", shots: [0] },
  ],
  aero: [
    { after: 'build a wind tunnel simulator', shots: [0, 2] },
    { after: 'for its 20% blockage', shots: [1] },
    { after: 'from Schiller–Naumann', shots: [3] },
  ],
  aether6: [
    { after: 'never the true state', shots: [2] },
    { after: 'flown twice in 300 seconds', shots: [0, 1] },
    { after: 'complete the mission', shots: [3] },
  ],
  ignis: [
    { after: 'rocket propulsion simulator', shots: [0] },
    { after: 'regenerative cooling', shots: [3, 4, 6] },
    { after: 'through a bell nozzle', shots: [1, 2] },
    { after: 'to within 4.5%', shots: [5] },
  ],
  'black-hole': [
    { after: 'black hole simulator', shots: [0] },
    { after: 'traced back from the camera', shots: [3] },
    { after: 'the disk is struck more than once', shots: [1] },
    { after: 'against closed-form values', shots: [2] },
  ],
  sparlab: [
    { after: 'a fixed mass budget', shots: [0, 1] },
    { after: 'a part rather than a grey field', shots: [2, 3] },
  ],
  'hf-scf': [
    { after: 'the oxygen lone pair', shots: [0, 1] },
    { after: 'of its C=O bond', shots: [3, 2] },
    { after: 'solve for new orbitals in a Gaussian basis', shots: [4, 5] },
    { after: 'any orbital from HOMO-3 to LUMO+3', shots: [6, 7] },
  ],
  quantize: [
    { after: 'which directions the measurements can see', shots: [3] },
    { after: '6.9 for spectroscopy alone', shots: [0, 1, 2] },
  ],
  formulate: [
    { after: 'a boiling-point window', shots: [2] },
    { after: 'a panel of seventeen property experts', shots: [1] },
    { after: 'each carrying its own uncertainty', shots: [3] },
    { after: 'a three-compound Pareto frontier', shots: [0] },
  ],
  olson: [
    { after: 'three automatic sliding doors', shots: [0, 1] },
    { after: 'down the west side to meet it', shots: [2, 3] },
    { after: 'the seismic demand on the same wall is 3.7 psf', shots: [4] },
    { after: 'are all sized to it', shots: [5] },
  ],
  terra: [
    { after: 'a local-first assistant for orchard growers', shots: [3, 0, 1] },
    // the raw and filtered maps were near twins of the flagged one: the
    // flagged station and the chat about it, then the neighbours' map, then
    // which stations the orchard's estimate used
    { after: 'nine kinds of fault', shots: [5, 7] },
    { after: 'with its neighbours', shots: [6] },
    { after: 'from the six nearest stations', shots: [9] },
    { after: 'per station-month', shots: [8] },
  ],
  'high-risk-roads': [
    { after: 'carry the most risk', shots: [0] },
    { after: '2023 collision records', shots: [1, 2] },
    { after: 'flagged for engineering attention', shots: [3] },
  ],
  // its write-up and pictures are in components/home/projects.tsx
  'ab-initio-md': [
    { after: 'takes the forces from that energy', shots: [0] },
    { after: 'hold the molecules at a set temperature', shots: [1] },
    { after: "water's computed shape matches published values", shots: [2] },
    { after: 'its energy does not drift', shots: [3] },
  ],
};
