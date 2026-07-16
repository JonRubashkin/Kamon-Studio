import type { MotifProps } from "./types";

/** uroko 鱗 — fish-scale triangle */
export function Uroko({ fill }: MotifProps) {
  return <path d="M 0 -42 L 48 38 L -48 38 Z" fill={fill} />;
}
