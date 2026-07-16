import type { MotifProps } from "./types";

/** ichimonji 一文字 — thick horizontal brush-stroke bar (the character 一) */
export function Ichimonji({ fill }: MotifProps) {
  return (
    <path
      d="M -44 -14
         C -22 -8 22 -8 44 -14
         C 49 -11 49 11 44 14
         C 22 8 -22 8 -44 14
         C -49 11 -49 -11 -44 -14 Z"
      fill={fill}
    />
  );
}
