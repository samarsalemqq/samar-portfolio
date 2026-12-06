"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

interface ContactComposerProps {
  text: string;
  href: string;
  sendLabel: string;
}

// A message bar, like a chat app's: the visitor's first line types itself once
// it scrolls into view, and the gold send button opens an email with that line.
// Screen readers get the link name at once; reduced motion shows the line typed.
export default function ContactComposer({ text, href, sendLabel }: ContactComposerProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const total = Array.from(text).length;
    let i = 0;
    let timer: number;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < total) timer = window.setTimeout(tick, 60 + Math.random() * 50);
    };
    timer = window.setTimeout(tick, 700);
    return () => window.clearTimeout(timer);
  }, [started, text]);

  const letters = Array.from(text);
  const done = still || count >= letters.length;
  const shown = still ? text : letters.slice(0, count).join("");

  return (
    <a
      ref={ref}
      href={href}
      aria-label={`${sendLabel}: ${text}`}
      className={`composer${done ? " is-ready" : ""}`}
    >
      <span className="composer-text" aria-hidden="true">
        {shown}
        <span className="composer-caret" />
      </span>
      <span className="composer-send" aria-hidden="true">
        <ArrowUp size={20} strokeWidth={2.4} />
      </span>
    </a>
  );
}
