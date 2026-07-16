/**
 * The single crest data model that drives the gallery, the editor and the
 * randomizer. Every crest in the app is an instance of `Crest`.
 */

export const ENCLOSURES = [
  "none",
  "maru",
  "thickRing",
  "doubleRing",
  "hexagon",
  "square",
  "snowRing",
] as const;
export type Enclosure = (typeof ENCLOSURES)[number];

export const MOTIF_IDS = [
  "aoiLeaf",
  "kiri",
  "mokko",
  "hishi",
  "uroko",
  "zeni",
  "hoshi",
  "umeBlossom",
  "katabami",
  "takanoha",
  "sasarindo",
  "ichimonji",
  "tsuru",
  "matsu",
] as const;
export type MotifId = (typeof MOTIF_IDS)[number];

export const COUNTS = [1, 2, 3, 4, 5, 6, 8] as const;
export type Count = (typeof COUNTS)[number];

/**
 * Minimal extension of the schema for the handful of famous crests whose
 * historical composition is not a plain center/radial arrangement.
 *
 * - grid:    2x2 diamond pack (Takeda four diamonds)
 * - cross:   two instances at the center, second rotated 90° (Shimazu)
 * - pyramid: three instances stacked 1-over-2 (Hōjō scales)
 * - rows:    six instances in two rows of three (Sanada coins)
 * - crossed: two instances crossed at an angle (Asano hawk feathers)
 * - stacked: one ichimonji bar above three hoshi (Mōri)
 */
export const LAYOUTS = [
  "grid",
  "cross",
  "pyramid",
  "rows",
  "crossed",
  "stacked",
] as const;
export type Layout = (typeof LAYOUTS)[number];

export type Crest = {
  enclosure: Enclosure;
  motif: MotifId;
  /** radial repetitions of the motif */
  count: Count;
  /** degrees, rotation of each motif instance around its own center */
  motifRotation: number;
  /** count 1 = center; count > 1 = radial ring */
  arrangement: "center" | "radial";
  /** 0–1, distance of motifs from center when radial */
  radius: number;
  /** 0.2–1, motif size relative to enclosure */
  scale: number;
  /** false = dark motif on light; true = kage-mon (light on dark disc) */
  inverted: boolean;
  /** special-cased composition for certain famous crests */
  layout?: Layout;
};

/**
 * Radius of the circular content area available to motifs inside each
 * enclosure, in viewBox units (the full canvas circle has radius 90).
 */
export const ENCLOSURE_INNER_RADIUS: Record<Enclosure, number> = {
  none: 90,
  maru: 80,
  thickRing: 72,
  doubleRing: 70,
  hexagon: 70,
  square: 56,
  snowRing: 70,
};

/** Clamp a crest into a guaranteed-valid, non-clipping state. */
export function clampCrest(c: Crest): Crest {
  const count = COUNTS.includes(c.count) ? c.count : 1;
  const scale = Math.min(1, Math.max(0.2, c.scale));
  const radius = Math.min(1, Math.max(0, c.radius));
  const arrangement = count === 1 ? "center" : "radial";
  const motifRotation = ((c.motifRotation % 360) + 360) % 360;
  return { ...c, count, scale, radius, arrangement, motifRotation };
}

export const DEFAULT_CREST: Crest = {
  enclosure: "maru",
  motif: "umeBlossom",
  count: 1,
  motifRotation: 0,
  arrangement: "center",
  radius: 0.6,
  scale: 0.8,
  inverted: false,
};
