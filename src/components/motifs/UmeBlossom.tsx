import type { MotifProps } from "./types";

/**
 * umeBlossom 梅 — plum blossom, umebachi style:
 * five rounded petals around a center disc, separated by a thin ring.
 */
export function UmeBlossom({ fill, bg }: MotifProps) {
  const petals = [];
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * (Math.PI / 180);
    petals.push(
      <circle key={i} cx={29 * Math.cos(a)} cy={29 * Math.sin(a)} r={19} fill={fill} />
    );
  }
  return (
    <g>
      {petals}
      <circle r={17} fill={bg} />
      <circle r={12.5} fill={fill} />
    </g>
  );
}
