"use client";

import { useEffect, useState } from "react";
import {
  COUNTS,
  DEFAULT_CREST,
  ENCLOSURES,
  MOTIF_IDS,
  clampCrest,
  type Count,
  type Crest,
  type Enclosure,
  type MotifId,
} from "@/lib/crest";
import { CrestSvg } from "@/components/CrestSvg";
import { MOTIF_LABELS } from "@/components/motifs";
import { FAMOUS_CRESTS } from "@/lib/famousCrests";
import { randomCrest } from "@/lib/random";

const ENCLOSURE_LABELS: Record<Enclosure, string> = {
  none: "None",
  maru: "Circle",
  thickRing: "Thick ring",
  doubleRing: "Double ring",
  hexagon: "Hexagon",
  square: "Square",
  snowRing: "Snow ring",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
      {children}
    </h3>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  disabled,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  disabled?: boolean;
  onChange: (v: number) => void;
}) {
  return (
    <label className={`block ${disabled ? "opacity-40" : ""}`}>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </span>
        <span className="text-sm tabular-nums">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-ink"
      />
    </label>
  );
}

export function Editor() {
  const [crest, setCrest] = useState<Crest>(DEFAULT_CREST);

  // Arriving via "generate a random crest" links (/editor/?random=1):
  // randomize once on mount, then clean the URL. Runs client-side only, so
  // it is safe for the static export.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("random")) {
      setCrest(randomCrest());
      params.delete("random");
      const query = params.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (query ? `?${query}` : "")
      );
    }
  }, []);

  // Every change funnels through clampCrest, so the preview can never show
  // an invalid or clipping state. Changing motif or count drops any
  // special-cased famous layout back to the standard arrangement.
  const update = (patch: Partial<Crest>, clearLayout = false) =>
    setCrest((prev) => {
      const next = { ...prev, ...patch };
      if (clearLayout) delete next.layout;
      return clampCrest(next);
    });

  const countIndex = COUNTS.indexOf(crest.count);
  const stepCount = (dir: -1 | 1) => {
    const next = COUNTS[countIndex + dir] as Count | undefined;
    if (next !== undefined) update({ count: next }, true);
  };

  const radialDisabled = crest.count === 1 || crest.layout !== undefined;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
      {/* Preview */}
      <div className="lg:sticky lg:top-8 lg:self-start">
        <div className="mx-auto max-w-[420px]">
          <div className="rounded-lg border border-line bg-white/40 p-6">
            <CrestSvg crest={crest} title="Crest preview" />
          </div>
          <button
            type="button"
            onClick={() => setCrest(randomCrest())}
            className="mt-3 w-full rounded-md border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-85"
          >
            ⚄ Generate random crest
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-7">
        <section>
          <SectionLabel>Enclosure</SectionLabel>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
            {ENCLOSURES.map((enclosure) => (
              <button
                key={enclosure}
                type="button"
                title={ENCLOSURE_LABELS[enclosure]}
                aria-pressed={crest.enclosure === enclosure}
                onClick={() => update({ enclosure })}
                className={`rounded-md border p-1 transition-colors ${
                  crest.enclosure === enclosure
                    ? "border-ink bg-white/70"
                    : "border-line bg-white/30 hover:border-muted"
                }`}
              >
                <CrestSvg
                  crest={{
                    ...DEFAULT_CREST,
                    enclosure,
                    motif: crest.motif,
                    count: 1,
                    scale: 0.55,
                    inverted: false,
                  }}
                  title={ENCLOSURE_LABELS[enclosure]}
                />
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionLabel>Motif</SectionLabel>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
            {MOTIF_IDS.map((motif) => (
              <button
                key={motif}
                type="button"
                title={`${MOTIF_LABELS[motif].en} ${MOTIF_LABELS[motif].ja}`}
                aria-pressed={crest.motif === motif}
                onClick={() => update({ motif }, true)}
                className={`rounded-md border p-1 transition-colors ${
                  crest.motif === motif
                    ? "border-ink bg-white/70"
                    : "border-line bg-white/30 hover:border-muted"
                }`}
              >
                <CrestSvg
                  crest={{
                    ...DEFAULT_CREST,
                    enclosure: "none",
                    motif,
                    count: 1,
                    scale: 0.95,
                    inverted: false,
                  }}
                  title={MOTIF_LABELS[motif].en}
                />
              </button>
            ))}
          </div>
        </section>

        <section className="flex items-center justify-between gap-4">
          <div>
            <SectionLabel>Count</SectionLabel>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => stepCount(-1)}
                disabled={countIndex <= 0}
                aria-label="Fewer motifs"
                className="h-9 w-9 rounded-md border border-line bg-white/40 text-lg leading-none hover:border-muted disabled:opacity-30"
              >
                −
              </button>
              <span className="w-6 text-center text-lg tabular-nums">{crest.count}</span>
              <button
                type="button"
                onClick={() => stepCount(1)}
                disabled={countIndex >= COUNTS.length - 1}
                aria-label="More motifs"
                className="h-9 w-9 rounded-md border border-line bg-white/40 text-lg leading-none hover:border-muted disabled:opacity-30"
              >
                +
              </button>
            </div>
          </div>
          <div>
            <SectionLabel>Ink</SectionLabel>
            <button
              type="button"
              role="switch"
              aria-checked={crest.inverted}
              onClick={() => update({ inverted: !crest.inverted })}
              className={`rounded-md border px-4 py-2 text-sm transition-colors ${
                crest.inverted
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-white/40 hover:border-muted"
              }`}
            >
              {crest.inverted ? "Inverted (kage)" : "Normal"}
            </button>
          </div>
        </section>

        <section className="space-y-5">
          <Slider
            label="Size"
            value={crest.scale}
            min={0.2}
            max={1}
            step={0.01}
            display={`${Math.round(crest.scale * 100)}%`}
            onChange={(v) => update({ scale: v })}
          />
          <Slider
            label="Ring distance"
            value={crest.radius}
            min={0}
            max={1}
            step={0.01}
            display={`${Math.round(crest.radius * 100)}%`}
            disabled={radialDisabled}
            onChange={(v) => update({ radius: v })}
          />
          <Slider
            label="Motif rotation"
            value={crest.motifRotation}
            min={0}
            max={359}
            step={1}
            display={`${Math.round(crest.motifRotation)}°`}
            onChange={(v) => update({ motifRotation: v })}
          />
        </section>

        <section>
          <SectionLabel>Start from a famous crest</SectionLabel>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {FAMOUS_CRESTS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                title={`${entry.clanEn} — ${entry.crestNameEn}`}
                onClick={() => setCrest(clampCrest({ ...entry.crest }))}
                className="w-20 shrink-0 rounded-md border border-line bg-white/30 p-1.5 transition-colors hover:border-muted"
              >
                <CrestSvg crest={entry.crest} title={entry.clanEn} />
                <span className="mt-1 block truncate text-center text-[10px] text-muted">
                  {entry.clanEn}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Crests with special compositions (Takeda, Shimazu, Hōjō, Sanada,
            Mōri, Asano) keep their layout until you change the motif or
            count.
          </p>
        </section>
      </div>
    </div>
  );
}
