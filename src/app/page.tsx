import Link from "next/link";
import { CrestSvg } from "@/components/CrestSvg";
import { FAMOUS_CRESTS } from "@/lib/famousCrests";
import { encodeCrest } from "@/lib/share";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-10 border-b border-line pb-8">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Kamon Studio
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Japanese family crests, drawn entirely in code. Browse the famous
          crests of history below, open any of them in the editor to make your
          own, or{" "}
          <Link href="/editor/?random=1" className="underline hover:text-ink">
            generate a random crest
          </Link>
          .
        </p>
      </header>

      <section aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="mb-6 font-serif text-2xl font-semibold">
          Famous crests
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAMOUS_CRESTS.map((entry) => (
            <li
              key={entry.id}
              className="group flex flex-col rounded-lg border border-line bg-white/40 p-5 transition-colors hover:border-muted"
            >
              <Link
                href={`/editor/?c=${encodeCrest(entry.crest)}`}
                title={`Open the ${entry.clanEn} crest in the editor`}
                className="mx-auto w-full max-w-[220px]"
              >
                <CrestSvg
                  crest={entry.crest}
                  title={`${entry.clanEn} — ${entry.crestNameEn}`}
                />
              </Link>
              <h3 className="mt-4 font-serif text-lg font-semibold leading-snug">
                {entry.clanEn}{" "}
                <span className="font-normal text-muted">{entry.clanJa}</span>
              </h3>
              <p className="text-sm text-muted">
                {entry.crestNameEn} · {entry.crestNameJa}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed">{entry.note}</p>
              {entry.caveat ? (
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  ※ {entry.caveat}
                </p>
              ) : null}
              <Link
                href={`/editor/?c=${encodeCrest(entry.crest)}`}
                className="mt-3 text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
              >
                Open in editor →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
