import type { MotifProps } from "./types";

/** zeni 銭 — coin: disc with a square hole */
export function Zeni({ fill }: MotifProps) {
  return (
    <path
      d="M 0 -44 A 44 44 0 1 1 0 44 A 44 44 0 1 1 0 -44 Z
         M -14 -14 L -14 14 L 14 14 L 14 -14 Z"
      fill={fill}
      fillRule="evenodd"
    />
  );
}
