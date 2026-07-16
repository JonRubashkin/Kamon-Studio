import type { CSSProperties } from "react";
import {
  type Crest,
  type Enclosure,
  ENCLOSURE_INNER_RADIUS,
} from "@/lib/crest";
import { MOTIF_COMPONENTS } from "@/components/motifs";

export const INK = "#1c1a17";
export const PAPER = "#f6f1e7";

type Instance = {
  motif: Crest["motif"] | "ichimonji";
  transform: string;
};

/** Build the transform for one motif instance. */
function t(x: number, y: number, rot: number, k: number): string {
  const parts: string[] = [];
  if (x !== 0 || y !== 0) parts.push(`translate(${round(x)} ${round(y)})`);
  if (rot % 360 !== 0) parts.push(`rotate(${round(rot)})`);
  parts.push(`scale(${round(k)})`);
  return parts.join(" ");
}

function round(n: number): number {
  return Math.round(n * 1000) / 1000;
}

/**
 * Compute every motif instance (position/rotation/scale) for a crest.
 * All placement is done here, purely with transforms.
 */
function computeInstances(crest: Crest): Instance[] {
  const innerR = ENCLOSURE_INNER_RADIUS[crest.enclosure];
  const m = crest.motif;
  const rot = crest.motifRotation;
  // Standard size: scale = 1 → the motif's 100-unit box spans the inner circle.
  const k = (crest.scale * innerR) / 50;

  switch (crest.layout) {
    case "cross": {
      // Two instances at the center, the second rotated 90° (Shimazu cross).
      // Stretched along the bar so the cross spans the circle while staying
      // reasonably slim.
      const kx = (crest.scale * innerR) / 48;
      const ky = (crest.scale * innerR) / 62;
      const s = `scale(${round(kx)} ${round(ky)})`;
      return [
        { motif: m, transform: rot % 360 !== 0 ? `rotate(${round(rot)}) ${s}` : s },
        { motif: m, transform: `rotate(${round(rot + 90)}) ${s}` },
      ];
    }
    case "grid": {
      // Four diamonds packed into one larger diamond with visible seams
      // (Takeda). Tuned to the hishi's 46×32 half-extents.
      const u = (crest.scale * innerR) / 98;
      const dx = 46 * 1.13 * u;
      const dy = 32 * 1.13 * u;
      return [
        { motif: m, transform: t(0, -dy, rot, u) },
        { motif: m, transform: t(dx, 0, rot, u) },
        { motif: m, transform: t(0, dy, rot, u) },
        { motif: m, transform: t(-dx, 0, rot, u) },
      ];
    }
    case "pyramid": {
      // One triangle resting on two (Hōjō scales). Tuned to the uroko's
      // 48-wide / 80-tall extents.
      const u = (crest.scale * innerR) / 98;
      const g = 1.03;
      return [
        { motif: m, transform: t(0, -40 * g * u, rot, u) },
        { motif: m, transform: t(-48 * g * u, 40 * g * u, rot, u) },
        { motif: m, transform: t(48 * g * u, 40 * g * u, rot, u) },
      ];
    }
    case "rows": {
      // Six coins in two rows of three (Sanada).
      const u = (crest.scale * innerR) / 136;
      const sx = 91 * u;
      const sy = 46 * u;
      const out: Instance[] = [];
      for (const y of [-sy, sy]) {
        for (const x of [-sx, 0, sx]) {
          out.push({ motif: m, transform: t(x, y, rot, u) });
        }
      }
      return out;
    }
    case "crossed": {
      // Two hawk feathers crossed at the center (Asano).
      const u = (crest.scale * innerR) / 50;
      return [
        { motif: m, transform: t(0, 0, rot - 35, u) },
        { motif: m, transform: t(0, 0, rot + 35, u) },
      ];
    }
    case "stacked": {
      // Three stars in a row above one ichimonji bar (Mōri).
      const s = crest.scale;
      const starK = (0.0044 * innerR * innerR * s) / innerR; // r ≈ 0.19·innerR
      const barK = (0.016 * innerR * innerR * s) / innerR; // half-width ≈ 0.8·innerR
      const starY = -0.36 * innerR * s;
      const starX = 0.42 * innerR * s;
      const barY = 0.34 * innerR * s;
      return [
        { motif: m, transform: t(-starX, starY, rot, starK) },
        { motif: m, transform: t(0, starY, rot, starK) },
        { motif: m, transform: t(starX, starY, rot, starK) },
        { motif: "ichimonji", transform: t(0, barY, rot, barK) },
      ];
    }
  }

  if (crest.count === 1 || crest.arrangement === "center") {
    return [{ motif: m, transform: t(0, 0, rot, k) }];
  }

  // Radial ring: one motif, repeated purely by rotation. Each instance's
  // local "up" points away from the center; radius is clamped so the motif's
  // bounding circle never leaves the inner area.
  const d = Math.max(0, crest.radius * (innerR - 50 * k));
  const out: Instance[] = [];
  for (let i = 0; i < crest.count; i++) {
    const angle = (360 * i) / crest.count;
    const parts = [`rotate(${round(angle)})`, `translate(0 ${round(-d)})`];
    if (rot % 360 !== 0) parts.push(`rotate(${round(rot)})`);
    parts.push(`scale(${round(k)})`);
    out.push({ motif: m, transform: parts.join(" ") });
  }
  return out;
}

function hexPoints(r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = ((-90 + i * 60) * Math.PI) / 180;
    pts.push(`${round(r * Math.cos(a))},${round(r * Math.sin(a))}`);
  }
  return pts.join(" ");
}

/** Six-lobed snow ring (yukiwa): bulging arcs with sharp cusps pinched inward. */
function yukiwaPath(): string {
  const cusp = 78;
  const lobe = 88;
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${round(r * Math.cos(a))} ${round(r * Math.sin(a))}`;
  };
  let d = `M ${pt(cusp, -90)}`;
  for (let i = 0; i < 6; i++) {
    const a0 = -90 + i * 60;
    d += ` Q ${pt(lobe + 3, a0 + 15)} ${pt(lobe, a0 + 30)}`;
    d += ` Q ${pt(lobe + 3, a0 + 45)} ${pt(cusp, a0 + 60)}`;
  }
  return d + " Z";
}

function EnclosureShape({ enclosure, color }: { enclosure: Enclosure; color: string }) {
  switch (enclosure) {
    case "none":
      return null;
    case "maru":
      return <circle r={87} fill="none" stroke={color} strokeWidth={6} />;
    case "thickRing":
      return <circle r={82} fill="none" stroke={color} strokeWidth={15} />;
    case "doubleRing":
      return (
        <g fill="none" stroke={color}>
          <circle r={86} strokeWidth={7} />
          <circle r={76.5} strokeWidth={2.5} />
        </g>
      );
    case "hexagon":
      return (
        <polygon
          points={hexPoints(86)}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeLinejoin="miter"
        />
      );
    case "square":
      return (
        <rect
          x={-62}
          y={-62}
          width={124}
          height={124}
          rx={4}
          fill="none"
          stroke={color}
          strokeWidth={5.5}
        />
      );
    case "snowRing":
      return (
        <path
          d={yukiwaPath()}
          fill="none"
          stroke={color}
          strokeWidth={5.5}
          strokeLinejoin="miter"
        />
      );
  }
}

/** Filled plate behind everything when the crest is inverted (kage-mon). */
function InvertedPlate({ enclosure, color }: { enclosure: Enclosure; color: string }) {
  switch (enclosure) {
    case "square":
      return <rect x={-67} y={-67} width={134} height={134} rx={6} fill={color} />;
    case "hexagon":
      return <polygon points={hexPoints(90)} fill={color} />;
    default:
      return <circle r={90} fill={color} />;
  }
}

export type CrestSvgProps = {
  crest: Crest;
  /** CSS size; the SVG is always square. Defaults to 100%. */
  size?: number | string;
  /** ink color — themeable later, monochrome in the UI */
  ink?: string;
  /** background/paper color used for interior detail and inversion */
  paper?: string;
  title?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * The one crest renderer. Gallery, editor and randomizer all draw crests
 * exclusively through this component.
 */
export function CrestSvg({
  crest,
  size = "100%",
  ink = INK,
  paper = PAPER,
  title,
  className,
  style,
}: CrestSvgProps) {
  const fg = crest.inverted ? paper : ink;
  const bg = crest.inverted ? ink : paper;
  const instances = computeInstances(crest);

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      style={style}
      role="img"
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <g transform="translate(100 100)">
        {crest.inverted && <InvertedPlate enclosure={crest.enclosure} color={ink} />}
        <EnclosureShape enclosure={crest.enclosure} color={fg} />
        {instances.map((inst, i) => {
          const Motif = MOTIF_COMPONENTS[inst.motif];
          return (
            <g key={i} transform={inst.transform}>
              <Motif fill={fg} bg={bg} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
