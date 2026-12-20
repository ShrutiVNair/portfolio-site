"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PipelineDiagram } from "./PipelineDiagram";

const GateScene = dynamic(() => import("./GateScene"), { ssr: false });

const LABELS = [
  ["01", "Oracle run"],
  ["02", "No-op run"],
  ["03", "Review"],
  ["", "Delivered"],
];

const RM = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const m = window.matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

function pickCount() {
  if (typeof window === "undefined") return 150;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const weak = (nav.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2;
  return weak ? 48 : window.innerWidth < 768 ? 80 : 120;
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hosts the 3D gate. The static SVG diagram renders first (and stays for
 * no-WebGL); the WebGL scene mounts after the page is idle so it never
 * competes with the headline for first paint.
 */
export function GateStage({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const labels = useRef<(HTMLElement | null)[]>([]);
  const [mode, setMode] = useState<"pending" | "webgl" | "fallback">("pending");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const still = useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM).matches,
    () => false,
  );
  const [count] = useState(pickCount);

  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let id = 0;
    const start = () => setMode(hasWebGL() ? "webgl" : "fallback");
    const kick = () => {
      if (w.requestIdleCallback) id = w.requestIdleCallback(start, { timeout: 2500 });
      else id = window.setTimeout(start, 1200);
    };
    if (document.readyState === "complete") kick();
    else window.addEventListener("load", kick, { once: true });
    return () => {
      window.removeEventListener("load", kick);
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      clearTimeout(id);
    };
  }, []);

  // scroll progress across the hero, pointer parallax, pause offscreen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const hero = el.closest("[data-hero]") as HTMLElement | null;
    const onScroll = () => {
      const h = hero ?? el;
      const r = h.getBoundingClientRect();
      const total = Math.max(1, r.height * 0.9);
      progress.current = Math.min(1, Math.max(0, -r.top / total));
    };
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (mode !== "webgl") return;
    const t = window.setTimeout(() => setReady(true), 350);
    return () => clearTimeout(t);
  }, [mode]);

  return (
    <div ref={root} className={`relative ${className}`}>
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <PipelineDiagram className="h-auto w-full max-w-[44rem] px-4" />
      </div>
      {mode === "webgl" && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <GateScene progress={progress} pointer={pointer} labels={labels} still={still} active={active} count={count} />
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            {LABELS.map((l, i) => (
              <span
                key={l[1]}
                ref={(n) => {
                  labels.current[i] = n;
                }}
                className="absolute left-0 top-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-graphite opacity-0 transition-opacity duration-300"
                style={{ marginLeft: i === 3 ? "-2rem" : "-0.25rem", marginTop: "-1.1rem" }}
              >
                {l[0] && <span>{l[0]}</span>}
                <span className={l[0] ? "hidden sm:inline" : ""}>
                  {l[0] ? " · " : ""}
                  {l[1]}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
      <p className="sr-only">
        Illustration: task cards pass through three gates, an oracle run, a no-op run and a human review. Accepted
        cards settle into a delivered stack; rework cards loop back to the start; rejected cards drop out.
      </p>
    </div>
  );
}
