import type { MotifProps } from "./types";

/**
 * kiri 桐 — paulownia in the 5-3 form: three leaves below, three upright
 * flower spikes above (five blossoms on the center spike, three on each side).
 */

// Leaf: pointed oval drawn from the origin downward; rotated for the sides.
const LEAF = "M 0 0 C -16 8 -19 27 0 46 C 19 27 16 8 0 0 Z";

export function Kiri({ fill }: MotifProps) {
  const blossom = (x: number, y: number, key: string) => (
    <circle key={key} cx={x} cy={y} r={5} fill={fill} />
  );
  return (
    <g>
      {/* leaves */}
      <g transform="translate(0 -2)">
        <path d={LEAF} fill={fill} />
        <path d={LEAF} fill={fill} transform="rotate(52)" />
        <path d={LEAF} fill={fill} transform="rotate(-52)" />
      </g>
      {/* stems */}
      <g stroke={fill} strokeWidth={3} strokeLinecap="round" fill="none">
        <path d="M 0 -2 L 0 -42" />
        <path d="M 0 -2 Q -12 -12 -25 -30" />
        <path d="M 0 -2 Q 12 -12 25 -30" />
      </g>
      {/* center spike: 5 blossoms */}
      {blossom(0, -45, "c0")}
      {blossom(-7, -37, "c1")}
      {blossom(7, -37, "c2")}
      {blossom(-12, -28, "c3")}
      {blossom(12, -28, "c4")}
      {/* side spikes: 3 blossoms each */}
      {blossom(-21, -18, "l0")}
      {blossom(-27, -27, "l1")}
      {blossom(-32, -36, "l2")}
      {blossom(21, -18, "r0")}
      {blossom(27, -27, "r1")}
      {blossom(32, -36, "r2")}
    </g>
  );
}
