"use client";

import { useEffect, useState } from "react";

export default function TypingTagline({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
      {displayed}
      {!done && (
        <span className="ml-0.5 inline-block w-[2px] h-[1em] bg-zinc-400 dark:bg-zinc-500 animate-pulse align-middle" />
      )}
    </span>
  );
}
