import type { Metadata } from "next";
import { Editor } from "@/components/Editor";

export const metadata: Metadata = { title: "Editor — Kamon Studio" };

export default function EditorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8 border-b border-line pb-4">
        <h1 className="text-2xl font-semibold">Editor</h1>
        <p className="mt-1 text-sm text-muted">
          Build a crest from traditional parts. Every control updates the
          preview instantly.
        </p>
      </header>
      <Editor />
    </div>
  );
}
