import type { MotifProps } from "./types";

/**
 * katabami 片喰 — wood sorrel: three heart-shaped leaflets pointing outward.
 * (The variant with blades between the leaflets is kenkatabami; this is the
 * plain form.)
 */

// One leaflet pointing up: base near the center, two round lobes at the top
// with a notch between them.
const LEAFLET =
  "M 0 -4 " +
  "C -5 -11 -12 -14 -18 -20 " +
  "C -26 -28 -24 -41 -14 -44 " +
  "C -7 -46 -2 -43 0 -39 " +
  "C 2 -43 7 -46 14 -44 " +
  "C 24 -41 26 -28 18 -20 " +
  "C 12 -14 5 -11 0 -4 Z";

export function Katabami({ fill }: MotifProps) {
  return (
    <g fill={fill}>
      {[0, 120, 240].map((a) => (
        <path key={a} d={LEAFLET} transform={`rotate(${a})`} />
      ))}
    </g>
  );
}
