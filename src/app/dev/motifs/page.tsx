import { CrestSvg } from "@/components/CrestSvg";
import { MOTIF_LABELS } from "@/components/motifs";
import { ENCLOSURES, MOTIF_IDS, type Crest, type MotifId } from "@/lib/crest";

export const metadata = { title: "Motif review — Kamon Studio" };

function motifCrest(motif: MotifId, inverted: boolean): Crest {
  return {
    enclosure: "none",
    motif,
    count: 1,
    motifRotation: 0,
    arrangement: "center",
    radius: 0,
    scale: 0.9,
    inverted,
  };
}

export default function MotifReviewPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8 border-b border-line pb-4">
        <h1 className="text-2xl font-semibold">Motif review</h1>
        <p className="mt-1 text-sm text-muted">
          Every motif, large, in normal and inverted (kage) form, plus a 64px
          crispness check.
        </p>
      </header>

      <ul className="space-y-10">
        {MOTIF_IDS.map((id) => (
          <li key={id} className="border-b border-line pb-10 last:border-b-0">
            <h2 className="mb-4 text-lg font-semibold">
              <code className="rounded bg-white/60 px-1.5 py-0.5 text-base">{id}</code>{" "}
              — {MOTIF_LABELS[id].en}{" "}
              <span className="font-normal text-muted">{MOTIF_LABELS[id].ja}</span>
            </h2>
            <div className="flex flex-wrap items-end gap-6">
              <figure>
                <CrestSvg crest={motifCrest(id, false)} size={240} title={`${id} normal`} />
                <figcaption className="mt-1 text-center text-xs text-muted">normal</figcaption>
              </figure>
              <figure>
                <CrestSvg crest={motifCrest(id, true)} size={240} title={`${id} inverted`} />
                <figcaption className="mt-1 text-center text-xs text-muted">inverted</figcaption>
              </figure>
              <figure>
                <CrestSvg crest={motifCrest(id, false)} size={64} title={`${id} small`} />
                <figcaption className="mt-1 text-center text-xs text-muted">64px</figcaption>
              </figure>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="mb-4 text-lg font-semibold">Enclosures</h2>
        <div className="flex flex-wrap gap-6">
          {ENCLOSURES.map((enclosure) => (
            <figure key={enclosure}>
              <CrestSvg
                crest={{
                  enclosure,
                  motif: "hoshi",
                  count: 1,
                  motifRotation: 0,
                  arrangement: "center",
                  radius: 0,
                  scale: 0.45,
                  inverted: false,
                }}
                size={160}
                title={`enclosure ${enclosure}`}
              />
              <figcaption className="mt-1 text-center text-xs text-muted">
                {enclosure}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
