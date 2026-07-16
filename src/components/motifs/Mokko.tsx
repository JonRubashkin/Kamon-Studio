import type { MotifProps } from "./types";

/**
 * mokko 木瓜 — quatrefoil mokkō. A full crest in itself: a thick four-lobed
 * band around a light window holding a small four-petaled flower.
 */
export function Mokko({ fill, bg }: MotifProps) {
  const lobes = [
    [0, -25],
    [25, 0],
    [0, 25],
    [-25, 0],
  ];
  const inner = [
    [0, -16],
    [16, 0],
    [0, 16],
    [-16, 0],
  ];
  const petal =
    "M 0 -3 C -4 -6 -5 -12 0 -19 C 5 -12 4 -6 0 -3 Z";
  return (
    <g>
      {lobes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={24} fill={fill} />
      ))}
      {inner.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={16} fill={bg} />
      ))}
      <g fill={fill}>
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d={petal} transform={`rotate(${a})`} />
        ))}
        <circle r={3.5} />
      </g>
    </g>
  );
}
