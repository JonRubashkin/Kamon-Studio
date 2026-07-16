import type { Metadata } from "next";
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
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
