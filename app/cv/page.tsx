import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "CV",
  description: "Lebenslauf von Malte Esch",
};

export default function CVPage() {
  return (
    <div className="min-h-dvh flex flex-col items-center bg-white dark:bg-zinc-950 px-6 py-8">
      <header className="w-full max-w-3xl flex items-center justify-between mb-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 transition-colors duration-150"
        >
          <ArrowLeft
            className="w-3.5 h-3.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          Zurück
        </Link>

        <a
          href="/cv.pdf"
          download="Malte_Esch_CV.pdf"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 transition-colors duration-150"
        >
          <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          Download
        </a>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-3xl rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
        <object
          data="/cv.pdf"
          type="application/pdf"
          aria-label="Malte Esch - Lebenslauf"
          className="flex-1 w-full min-h-[80vh]"
        >
          <div className="flex flex-col items-center justify-center gap-3 p-8 text-center text-sm text-zinc-600 dark:text-zinc-400">
            <p>Die PDF-Vorschau wird von deinem Browser nicht unterstützt.</p>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-zinc-900 dark:text-zinc-100"
            >
              Lebenslauf direkt öffnen (PDF)
            </a>
          </div>
        </object>
      </main>
    </div>
  );
}
