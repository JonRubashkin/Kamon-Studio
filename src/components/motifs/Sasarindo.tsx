import type { MotifProps } from "./types";

/**
 * sasarindo 笹竜胆 — bamboo-gentian: five bamboo leaves fanned above,
 * three gentian blossoms below.
 */

// Bamboo leaf drawn from the origin upward.
const LEAF = "M 0 0 C -6.5 -7 -7.5 -21 0 -35 C 7.5 -21 6.5 -7 0 0 Z";

function Blossom({ x, y, fill, bg }: { x: number; y: number; fill: string; bg: string }) {
  const petals = [];
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * (Math.PI / 180);
    petals.push(
      <circle key={i} cx={6.5 * Math.cos(a)} cy={6.5 * Math.sin(a)} r={4} fill={fill} />
    );
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      {petals}
      <circle r={4.5} fill={fill} />
      <circle r={2} fill={bg} />
    </g>
  );
}

export function Sasarindo({ fill, bg }: MotifProps) {
  return (
    <g>
      {/* leaves fan out around a point just below their bases */}
      {[-70, -35, 0, 35, 70].map((a) => (
        <g key={a} transform={`rotate(${a} 0 -2)`}>
          <path d={LEAF} fill={fill} transform="translate(0 -8)" />
        </g>
      ))}
      <Blossom x={-19} y={24} fill={fill} bg={bg} />
      <Blossom x={19} y={24} fill={fill} bg={bg} />
      <Blossom x={0} y={35} fill={fill} bg={bg} />
    </g>
  );
}
