import type { MotifProps } from "./types";

/**
 * takanoha 鷹の羽 — a single hawk feather, drawn vertically with a rounded
 * tip at the top and a short quill at the base. The central shaft and the
 * diagonal barb stripes are drawn in the background color so two crossed
 * feathers read clearly.
 */
export function Takanoha({ fill, bg }: MotifProps) {
  return (
    <g>
      <path
        d="M -13 -28
           C -13 -40 -7 -46 0 -46
           C 7 -46 13 -40 13 -28
           L 13 32
           C 13 37 10 40 5 40
           L 2 40 L 2 47 L -2 47 L -2 40 L -5 40
           C -10 40 -13 37 -13 32 Z"
        fill={fill}
      />
      <g stroke={bg} strokeWidth={2.6} strokeLinecap="round" fill="none">
        <path d="M 0 -41 L 0 40" />
        <path d="M -12.5 -14 L 12.5 -24" />
        <path d="M -12.5 2 L 12.5 -8" />
        <path d="M -12.5 18 L 12.5 8" />
        <path d="M -12.5 34 L 12.5 24" />
      </g>
    </g>
  );
}
