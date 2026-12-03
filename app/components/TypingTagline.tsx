"use client";

import { useEffect, useState } from "react";

export default function TypingTagline({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);

    if (!text) {
      setDone(true);
      return;
    }

    const chars = Array.from(text);
    let i = 0;

    const interval = setInterval(() => {
      i++;
      setDisplayed(chars.slice(0, i).join(""));
      if (i >= chars.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span
      className="relative inline-block font-mono text-sm text-zinc-500 dark:text-zinc-400"
      aria-label={text}
    >
      <span className="invisible" aria-hidden="true">
        {text}
      </span>

      <span className="absolute inset-0" aria-hidden="true">
        {displayed}
        {!done && (
          <span className="ml-0.5 inline-block h-[1em] w-0.5 bg-zinc-400 align-middle animate-pulse dark:bg-zinc-500" />
        )}
      </span>
    </span>
  );
}
