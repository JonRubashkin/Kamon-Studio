import type { MotifProps } from "./types";

/**
 * aoiLeaf 葵 — hollyhock leaf (Tokugawa style).
 * Heart-shaped blade with the tip pointing down (toward the center when
 * placed radially) and veins fanning out from near the tip.
 */
export function AoiLeaf({ fill, bg }: MotifProps) {
  return (
    <g>
      <path
        d="M 0 44
           C -14 34 -34 22 -41 4
           C -46 -8 -42 -22 -30 -28
           C -18 -34 -6 -30 0 -20
           C 6 -30 18 -34 30 -28
           C 42 -22 46 -8 41 4
           C 34 22 14 34 0 44 Z"
        fill={fill}
      />
      <g stroke={bg} strokeWidth={2.6} strokeLinecap="round" fill="none">
        <path d="M 0 37 L 0 -13" />
        <path d="M 0 30 Q -13 12 -25 -17" />
        <path d="M 0 30 Q 13 12 25 -17" />
        <path d="M 0 32 Q -19 16 -33 -3" />
        <path d="M 0 32 Q 19 16 33 -3" />
      </g>
    </g>
  );
}
