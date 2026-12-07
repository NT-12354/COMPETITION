import { useEffect } from "react";
import { EXHIBITS, EXHIBIT_BY_ID } from "../data/exhibits";
import { DEMOS } from "./ExhibitDemos";
import { Label } from "./ui";
import { cn } from "../utils/cn";

export function ExhibitDetail({ id, onClose, onNavigate }: { id: string; onClose: () => void; onNavigate: (id: string) => void }) {
  const ex = EXHIBIT_BY_ID[id];
  const idx = EXHIBITS.findIndex((e) => e.id === id);
  const Demo = DEMOS[id as keyof typeof DEMOS];
  const next = EXHIBITS[(idx + 1) % EXHIBITS.length];
  const prev = EXHIBITS[(idx - 1 + EXHIBITS.length) % EXHIBITS.length];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(next.id);
      if (e.key === "ArrowLeft") onNavigate(prev.id);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onNavigate, next.id, prev.id]);

  const dark = ex.bg === "bg-ink" || ex.bg === "bg-cobalt";

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto fade-in" role="dialog" aria-modal="true" aria-label={ex.title}>
      <div className={cn("min-h-full", ex.bg, ex.fg)} key={id}>
        <div className="mx-auto max-w-[1480px] px-5 pb-16 pt-5 md:px-10">
          {/* top bar */}
          <div className={cn("flex items-center justify-between border-b pb-4", ex.border)}>
            <div className="flex items-center gap-4">
              <Label>EXHIBIT {ex.id} / 005</Label>
              <Label className={ex.muted}>{ex.category}</Label>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate(prev.id)}
                className={cn("border px-3 py-2 font-mono text-[10.5px] tracking-wider transition-colors", ex.border, dark ? "hover:bg-ivory hover:text-ink" : "hover:bg-ink hover:text-ivory")}
                aria-label="Previous exhibit"
              >
                ← {prev.id}
              </button>
              <button
                onClick={() => onNavigate(next.id)}
                className={cn("border px-3 py-2 font-mono text-[10.5px] tracking-wider transition-colors", ex.border, dark ? "hover:bg-ivory hover:text-ink" : "hover:bg-ink hover:text-ivory")}
                aria-label="Next exhibit"
              >
                {next.id} →
              </button>
              <button
                onClick={onClose}
                className={cn("px-4 py-2 font-mono text-[10.5px] tracking-wider", dark ? "bg-ivory text-ink hover:bg-lime" : "bg-ink text-ivory hover:bg-cobalt")}
              >
                CLOSE ✕
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[clamp(4rem,12vw,9rem)] font-bold leading-[0.8] opacity-20">{ex.id}</div>
              <h2 className="-mt-4 font-serif text-[clamp(3rem,7vw,6.2rem)] leading-[0.88] tracking-[-0.02em]">{ex.title}</h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed">{ex.blurb}</p>

              <div className="mt-10 space-y-6">
                {[
                  ["THE PSYCHOLOGY", ex.principle],
                  ["HOW TO SPOT IT", ex.tell],
                  ["THE HONEST ALTERNATIVE", ex.counter],
                ].map(([h, t], i) => (
                  <div key={h} className={cn("grid grid-cols-[28px_1fr] gap-3 border-t pt-4", ex.border)}>
                    <Label className={ex.muted}>0{i + 1}</Label>
                    <div>
                      <Label>{h}</Label>
                      <p className={cn("mt-2 text-[14.5px] leading-relaxed", ex.muted)}>{t}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-coral blink" />
                <Label>EDUCATIONAL SIMULATION · FICTIONAL BRAND · NO DATA COLLECTED</Label>
              </div>
              <Demo />
            </div>
          </div>

          {/* next exhibit */}
          <button
            onClick={() => onNavigate(next.id)}
            className={cn("group mt-16 flex w-full items-end justify-between border-t pt-6 text-left", ex.border)}
          >
            <div>
              <Label className={ex.muted}>NEXT EXHIBIT</Label>
              <div className="mt-2 font-serif text-[clamp(2rem,5vw,4rem)] leading-none transition-transform duration-500 group-hover:translate-x-3">
                {next.id} — {next.title}
              </div>
            </div>
            <span className="font-mono text-2xl transition-transform duration-500 group-hover:translate-x-2">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
