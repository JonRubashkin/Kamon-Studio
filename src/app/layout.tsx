import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kamon Studio",
    template: "%s — Kamon Studio",
  },
  description:
    "Browse famous Japanese family crests, build your own from traditional parts, or generate one at random. Every crest is drawn as inline SVG from code.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <nav className="border-b border-line">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="font-serif text-lg font-semibold tracking-tight">
              Kamon Studio <span className="font-normal text-muted">家紋</span>
            </Link>
            <div className="flex gap-4 text-sm sm:gap-5">
              <Link href="/" className="hover:underline">
                Gallery
              </Link>
              <Link href="/editor/" className="hover:underline">
                Editor
              </Link>
              <Link href="/editor/?random=1" className="hover:underline">
                Random
              </Link>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-muted sm:px-6">
            <p>
              Every crest on this site is drawn as inline SVG from code — no
              image assets, no server.
            </p>
            <Link href="/dev/motifs/" className="hover:underline">
              Motif review
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
