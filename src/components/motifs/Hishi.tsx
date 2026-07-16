import type { MotifProps } from "./types";

/** hishi 菱 — diamond / lozenge, wider than tall */
export function Hishi({ fill }: MotifProps) {
  return <path d="M 0 -32 L 46 0 L 0 32 L -46 0 Z" fill={fill} />;
}
