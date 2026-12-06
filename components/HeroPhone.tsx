"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";

export interface PhoneApp {
  slug: string;
  title: string;
  icon: string;
  iconIsLogo: boolean;
  screens: string[];
  framed: boolean;
}

const SLABS = 12; // 1px layers stacked behind the screen give the phone its thickness
const STEP_MS = 2800;

// A 3D phone that leans toward the pointer and plays the apps' screens one
// after another. Hovering an app icon shows that app; clicking opens its page.
// Touch screens get a slow sway instead, and reduced motion keeps it still.
export default function HeroPhone({
  apps,
  rtl,
  labels,
}: {
  apps: PhoneApp[];
  rtl: boolean;
  labels: { pause: string; play: string; screenshot: string };
}) {
  const screens = apps.flatMap((app, appIndex) =>
    app.screens.map((src) => ({ src, appIndex, framed: app.framed, title: app.title }))
  );
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [still, setStill] = useState(false);
  const holding = useRef(false);
  const inView = useRef(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const activeApp = screens[current]?.appIndex ?? 0;

  // Lean toward the pointer, easing so the phone feels like it has weight.
  useEffect(() => {
    const phone = phoneRef.current;
    const stage = stageRef.current;
    if (!phone || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setStill(reduce);

    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
    });
    observer.observe(stage);
    if (reduce || !fine) return () => observer.disconnect();

    const base = rtl ? 16 : -16;
    let target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    const step = () => {
      now.x += (target.x - now.x) * 0.08;
      now.y += (target.y - now.y) * 0.08;
      phone.style.setProperty("--ry", `${(base + now.x * 22).toFixed(2)}deg`);
      phone.style.setProperty("--rx", `${(4 - now.y * 10).toFixed(2)}deg`);
      phone.style.setProperty("--gx", `${(50 + now.x * 30).toFixed(1)}%`);
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002;
      frame = moving && inView.current ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      target = {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
      };
      if (!frame) frame = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [rtl]);

  // Next screen every few seconds, unless stopped, hovered or scrolled away.
  useEffect(() => {
    if (!playing || still) return;
    const timer = window.setInterval(() => {
      if (holding.current || !inView.current) return;
      setCurrent((index) => (index + 1) % screens.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [playing, still, screens.length]);

  const showApp = (appIndex: number) => {
    holding.current = true;
    if (screens[current]?.appIndex !== appIndex) {
      setCurrent(screens.findIndex((screen) => screen.appIndex === appIndex));
    }
  };
  const release = () => {
    holding.current = false;
  };

  return (
    <div ref={stageRef} className="hero-stage">
      <div className="phone-rig">
        <div
          ref={phoneRef}
          className={`phone ${still ? "" : "phone--sway"}`}
          style={{ "--ry": `${rtl ? 16 : -16}deg` } as CSSProperties}
        >
          {Array.from({ length: SLABS }, (_, i) => (
            <span key={i} className="phone-slab" style={{ "--i": i + 1 } as CSSProperties} />
          ))}
          <div className="phone-front">
            <div className="phone-screen">
              {screens.map((screen, index) => (
                <div
                  key={screen.src}
                  className={`phone-shot ${screen.framed ? "is-framed" : ""} ${
                    index === current ? "is-on" : ""
                  }`}
                >
                  <Image
                    src={screen.src}
                    alt={index === current ? `${screen.title} ${labels.screenshot}` : ""}
                    fill
                    sizes="260px"
                    loading="eager"
                  />
                </div>
              ))}
              <span className="phone-island" aria-hidden="true" />
              <span className="phone-glare" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
      <span className="phone-shadow" aria-hidden="true" />

      {apps.map((app, index) => (
        <Link
          key={app.slug}
          href={`/projects/${app.slug}`}
          onPointerEnter={() => showApp(index)}
          onPointerLeave={release}
          onFocus={() => showApp(index)}
          onBlur={release}
          className={`orbit-app orbit-app--${app.slug} ${index === activeApp ? "is-active" : ""}`}
        >
          <Image
            src={app.icon}
            alt=""
            width={128}
            height={128}
            className={`orbit-app-art ${app.iconIsLogo ? "is-logo object-contain" : "app-icon"}`}
          />
          <span className="orbit-app-name">{app.title}</span>
        </Link>
      ))}

      {still ? null : (
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? labels.pause : labels.play}
          title={playing ? labels.pause : labels.play}
          className="phone-toggle inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-border bg-charcoal/60 text-muted backdrop-blur transition-colors hover:border-accent hover:text-ink"
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
