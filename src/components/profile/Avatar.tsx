"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { imageToLuma, lumaToAscii } from "@/lib/ascii/image";
import { scramble, thresholds } from "@/lib/ascii/reveal";

const COLS = 64;
const ROWS = 32;
const DURATION_MS = 450;
const TICK_MS = 70;

type Source = { luma: number[][]; chars: string[][]; thresholds: number[][] };

export function Avatar({ src, alt }: { src: string; alt: string }) {
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  const source = useRef<Source | null>(null);
  const progress = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const build = () => {
      const img = new window.Image();
      img.onload = () => {
        const luma = imageToLuma(img, COLS, ROWS);
        if (cancelled || !luma) return;
        source.current = {
          luma,
          chars: [],
          thresholds: luma.map((row, i) => thresholds(row.length, i + 1)),
        };
      };
      img.src = src;
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const handle = idle(build);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
      cancelAnimationFrame(frame.current);
    };
  }, [src]);

  const go = useCallback((to: 0 | 1) => {
    if (!source.current) return;
    target.current = to;
    setShown(to === 1);
    if (to === 1) {
      // Resolved on each hover so the mapping follows the current theme.
      source.current.chars = lumaToAscii(source.current.luma, !document.documentElement.classList.contains("dark"));
    }

    const paint = (now: number) => {
      const data = source.current;
      if (!data) return;
      const p = progress.current;
      const tick = Math.floor(now / TICK_MS);
      setText(
        data.chars
          .map((row, i) => (p >= 1 ? row.join("") : scramble(row, data.thresholds[i], p, tick * 1009 + i)))
          .join("\n"),
      );
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.current = to;
      paint(performance.now());
      return;
    }

    cancelAnimationFrame(frame.current);
    last.current = performance.now();

    function step(now: number) {
      const delta = (now - last.current) / DURATION_MS;
      last.current = now;
      progress.current =
        target.current > progress.current
          ? Math.min(target.current, progress.current + delta)
          : Math.max(target.current, progress.current - delta);
      paint(now);
      if (progress.current !== target.current) frame.current = requestAnimationFrame(step);
    }
    frame.current = requestAnimationFrame(step);
  }, []);

  return (
    <div
      className="relative z-1 -mt-15 size-31 overflow-hidden rounded-full border-5 border-bg bg-chip"
      onPointerEnter={(e) => e.pointerType !== "touch" && go(1)}
      onPointerLeave={(e) => e.pointerType !== "touch" && go(0)}
      onPointerDown={(e) => e.pointerType === "touch" && go(target.current === 1 ? 0 : 1)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="124px"
        priority
        className={`object-cover transition-opacity duration-300 ${shown ? "opacity-0" : "opacity-100"}`}
      />
      <pre
        aria-hidden="true"
        className={`absolute inset-0 m-0 flex items-center justify-center bg-bg font-mono text-[3px] leading-[3.56px] text-fg select-none transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
      >
        {text}
      </pre>
    </div>
  );
}
