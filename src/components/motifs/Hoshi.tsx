import type { MotifProps } from "./types";

/** hoshi 星 — filled circle (star/dot) */
export function Hoshi({ fill }: MotifProps) {
  return <circle r={44} fill={fill} />;
}
