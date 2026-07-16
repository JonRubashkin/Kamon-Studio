import type { MotifProps } from "./types";

/**
 * tsuru 鶴 — crane with spread wings in a circular composition
 * (tsuru-no-maru style). Two mirrored wings sweep up around the circle,
 * feather tips scalloped on the inner edge; body at the bottom, neck and
 * head rising through the middle.
 */

// Right wing: rises from the body along the side of the circle (outer edge
// r≈46) and tapers to a point near the top; the inner edge returns along
// r≈32 as rounded feather tips.
const WING =
  "M 12 44 " +
  "A 46 46 0 0 0 11.9 -44.4 " +
  "C 13 -38 13.5 -32 14 -26.8 " +
  "A 8.5 8.5 0 0 0 25.4 -14.6 " +
  "A 8.5 8.5 0 0 0 29.3 0 " +
  "A 8.5 8.5 0 0 0 25.4 14.6 " +
  "A 8.5 8.5 0 0 0 14 26.8 " +
  "C 13 33 12.5 38 12 44 Z";

export function Tsuru({ fill, bg }: MotifProps) {
  return (
    <g>
      <path d={WING} fill={fill} />
      <path d={WING} fill={fill} transform="scale(-1 1)" />
      {/* body */}
      <ellipse cx={0} cy={39} rx={14} ry={9} fill={fill} />
      {/* tail */}
      <path d="M -6 44 L 0 50 L 6 44 Z" fill={fill} />
      {/* neck rising to the head in the gap between the wing tips */}
      <path
        d="M 2 38 C -7 30 -8 12 -4 -6 C -2 -16 -2 -26 -3 -32"
        stroke={fill}
        strokeWidth={4.5}
        strokeLinecap="round"
        fill="none"
      />
      {/* head and beak */}
      <circle cx={-3} cy={-35} r={5.5} fill={fill} />
      <path d="M -4 -40 L -19 -33 L -4 -30 Z" fill={fill} />
      {/* eye hint */}
      <circle cx={-3} cy={-36} r={1.3} fill={bg} />
    </g>
  );
}
