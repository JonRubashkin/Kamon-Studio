import type { MotifProps } from "./types";

/**
 * matsu 松 — stylized three-tier pine: three stacked domes, widest at the
 * bottom, over a short trunk.
 */
export function Matsu({ fill }: MotifProps) {
  return (
    <g fill={fill}>
      {/* top tier */}
      <path d="M -21 -22 C -21 -41 21 -41 21 -22 Z" />
      {/* middle tier */}
      <path d="M -33 1 C -33 -20 33 -20 33 1 Z" />
      {/* bottom tier */}
      <path d="M -45 26 C -45 4 45 4 45 26 Z" />
      {/* trunk */}
      <path d="M -5 24 L 5 24 L 5 43 C 5 45 3 46 0 46 C -3 46 -5 45 -5 43 Z" />
    </g>
  );
}
