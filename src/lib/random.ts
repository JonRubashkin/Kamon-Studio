import {
  clampCrest,
  type Count,
  type Crest,
  type Enclosure,
  type MotifId,
} from "./crest";

/**
 * Weighted random crest generation. Deliberately not uniform: biased toward
 * counts of 1/3/5, radial arrangements, an enclosure present ~60% of the
 * time, and upright un-inverted ink — so output looks plausible, not chaotic.
 */

type Weighted<T> = [T, number][];

function pick<T>(rng: () => number, entries: Weighted<T>): T {
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let roll = rng() * total;
  for (const [value, w] of entries) {
    roll -= w;
    if (roll < 0) return value;
  }
  return entries[entries.length - 1][0];
}

const ENCLOSURE_WEIGHTS: Weighted<Enclosure> = [
  ["maru", 24],
  ["thickRing", 9],
  ["doubleRing", 9],
  ["hexagon", 6],
  ["square", 5],
  ["snowRing", 7],
];

const MOTIF_WEIGHTS: Weighted<MotifId> = [
  ["aoiLeaf", 8],
  ["kiri", 6],
  ["mokko", 5],
  ["hishi", 9],
  ["uroko", 9],
  ["zeni", 8],
  ["hoshi", 9],
  ["umeBlossom", 9],
  ["katabami", 9],
  ["takanoha", 8],
  ["sasarindo", 5],
  ["ichimonji", 6],
  ["tsuru", 4],
  ["matsu", 7],
];

const COUNT_WEIGHTS: Weighted<Count> = [
  [1, 30],
  [2, 8],
  [3, 22],
  [4, 7],
  [5, 18],
  [6, 8],
  [8, 7],
];

/** Motifs that are full compositions in themselves — always shown solo. */
const SOLO_MOTIFS: ReadonlySet<MotifId> = new Set(["mokko", "tsuru"]);
/** Complex pictorial motifs that get busy beyond a few repetitions. */
const LOW_COUNT_MOTIFS: ReadonlySet<MotifId> = new Set([
  "kiri",
  "sasarindo",
  "matsu",
]);

const ROTATION_STEPS = [0, 45, 90, 135, 180, 225, 270, 315];

function range(rng: () => number, min: number, max: number): number {
  return min + rng() * (max - min);
}

export function randomCrest(rng: () => number = Math.random): Crest {
  // enclosure present ~60% of the time
  const enclosure: Enclosure = rng() < 0.6 ? pick(rng, ENCLOSURE_WEIGHTS) : "none";

  const motif = pick(rng, MOTIF_WEIGHTS);

  let count = pick(rng, COUNT_WEIGHTS);
  if (SOLO_MOTIFS.has(motif)) count = 1;
  else if (LOW_COUNT_MOTIFS.has(motif) && count > 3) count = pick(rng, [[1, 2], [3, 1]]);

  // mostly upright; occasionally flipped or stepped
  const rotRoll = rng();
  const motifRotation =
    rotRoll < 0.7 ? 0 : rotRoll < 0.85 ? 180 : ROTATION_STEPS[Math.floor(rng() * ROTATION_STEPS.length)];

  const scale =
    count === 1
      ? Math.round(range(rng, 0.6, 0.95) * 100) / 100
      : Math.round(range(rng, 0.45, 0.8) * 100) / 100;

  const radius = Math.round(range(rng, 0.55, 0.95) * 100) / 100;

  return clampCrest({
    enclosure,
    motif,
    count,
    motifRotation,
    arrangement: count === 1 ? "center" : "radial",
    radius,
    scale,
    inverted: rng() < 0.15,
  });
}
