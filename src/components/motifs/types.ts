/**
 * Every motif renders into a normalized 100×100 box centered on the origin
 * (coordinates from -50 to 50, y down). The crest renderer positions, scales
 * and rotates instances purely via <g transform>.
 *
 * `fill` is the motif's ink color. `bg` is the current background color and
 * is used for interior detail (veins, shafts, separations) so the motif
 * inverts correctly when the renderer swaps the two.
 */
export type MotifProps = {
  fill: string;
  bg: string;
};
