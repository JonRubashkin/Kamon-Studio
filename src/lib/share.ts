import {
  clampCrest,
  COUNTS,
  ENCLOSURES,
  LAYOUTS,
  MOTIF_IDS,
  type Count,
  type Crest,
  type Enclosure,
  type Layout,
  type MotifId,
} from "./crest";

/**
 * Share links encode the crest as base64url(JSON) in a `?c=` query param.
 * Decoding is defensive: anything malformed returns null instead of
 * producing a broken editor state.
 */

export function encodeCrest(crest: Crest): string {
  return btoa(JSON.stringify(crest))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function isFiniteNumber(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

export function decodeCrest(encoded: string): Crest | null {
  let parsed: unknown;
  try {
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    parsed = JSON.parse(atob(b64));
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null) return null;
  const o = parsed as Record<string, unknown>;

  if (!(ENCLOSURES as readonly string[]).includes(o.enclosure as string)) return null;
  if (!(MOTIF_IDS as readonly string[]).includes(o.motif as string)) return null;
  if (!(COUNTS as readonly number[]).includes(o.count as number)) return null;
  if (!isFiniteNumber(o.motifRotation)) return null;
  if (o.arrangement !== "center" && o.arrangement !== "radial") return null;
  if (!isFiniteNumber(o.radius)) return null;
  if (!isFiniteNumber(o.scale)) return null;
  if (typeof o.inverted !== "boolean") return null;
  if (
    o.layout !== undefined &&
    !(LAYOUTS as readonly string[]).includes(o.layout as string)
  ) {
    return null;
  }

  const crest: Crest = {
    enclosure: o.enclosure as Enclosure,
    motif: o.motif as MotifId,
    count: o.count as Count,
    motifRotation: o.motifRotation,
    arrangement: o.arrangement,
    radius: o.radius,
    scale: o.scale,
    inverted: o.inverted,
    ...(o.layout !== undefined ? { layout: o.layout as Layout } : {}),
  };
  return clampCrest(crest);
}
