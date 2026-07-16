import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kamon Studio",
  description:
    "Browse famous Japanese family crests, build your own from traditional parts, or generate one at random.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <nav className="border-b border-line">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="font-semibold tracking-tight">
              Kamon Studio <span className="font-normal text-muted">家紋</span>
            </Link>
            <div className="flex gap-4 text-sm">
              <Link href="/" className="hover:underline">
                Gallery
              </Link>
              <Link href="/editor/" className="hover:underline">
                Editor
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
