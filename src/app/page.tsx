import Link from "next/link";
import { CrestSvg } from "@/components/CrestSvg";
import { FAMOUS_CRESTS } from "@/lib/famousCrests";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-10 border-b border-line pb-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Kamon Studio
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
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
        <h2 id="gallery-heading" className="mb-6 text-xl font-semibold">
          Famous crests
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAMOUS_CRESTS.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-col rounded-lg border border-line bg-white/40 p-5"
            >
              <div className="mx-auto w-full max-w-[220px]">
                <CrestSvg
                  crest={entry.crest}
                  title={`${entry.clanEn} — ${entry.crestNameEn}`}
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug">
                {entry.clanEn}{" "}
                <span className="font-normal text-muted">{entry.clanJa}</span>
              </h3>
              <p className="text-sm text-muted">
                {entry.crestNameEn} · {entry.crestNameJa}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{entry.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
