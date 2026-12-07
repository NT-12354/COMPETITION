import { createContext, useContext, type ReactNode } from "react";
import type { CatKey } from "../data/categories";
import { cn } from "../utils/cn";

export interface ChElement {
  id: string;
  label: string;
  pattern: boolean;
  category?: CatKey;
  principle: string;
  why: string;
}

export type Phase = "inspect" | "review";

interface Ctx {
  phase: Phase;
  elements: Record<string, ChElement>;
  flagged: string[];
  toggle: (id: string) => void;
  focusId: string | null;
}

export const ChCtx = createContext<Ctx | null>(null);

export function Hot({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const c = useContext(ChCtx);
  if (!c) return <>{children}</>;
  const el = c.elements[id];
  const idx = c.flagged.indexOf(id);
  const flagged = idx >= 0;
  const review = c.phase === "review";
  const hit = review && el.pattern && flagged;
  const miss = review && el.pattern && !flagged;
  const falsePos = review && !el.pattern && flagged;
  const focus = c.focusId === id;

  let badge: ReactNode = null;
  if (!review && flagged) badge = <span className="pop bg-coral text-ink">{idx + 1}</span>;
  if (hit) badge = <span className="pop bg-lime text-ink">✓</span>;
  if (miss) badge = <span className="pop bg-coral text-ink">!</span>;
  if (falsePos) badge = <span className="pop bg-ink text-ivory">✕</span>;

  return (
    <div
      role="button"
      tabIndex={0}
      data-hot={id}
      aria-pressed={flagged}
      aria-label={`${flagged ? "Unflag" : "Flag"} ${el.label}`}
      data-cursor={review ? undefined : flagged ? "UNFLAG" : "FLAG"}
      onClick={() => !review && c.toggle(id)}
      onKeyDown={(e) => {
        if (!review && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          c.toggle(id);
        }
      }}
      className={cn(
        "relative outline outline-2 outline-offset-4 transition-all duration-300",
        !review && "cursor-pointer outline-dashed outline-transparent hover:outline-cobalt hover:bg-cobalt/[0.06]",
        !review && flagged && "!outline-solid !outline-coral bg-coral/10",
        hit && "!outline-solid !outline-lime bg-lime/30",
        miss && "!outline-dashed !outline-coral bg-coral/10",
        falsePos && "!outline-solid !outline-stone/60",
        focus && "z-10 ring-4 ring-cobalt ring-offset-4",
        className,
      )}
    >
      <div className="pointer-events-none">{children}</div>
      {badge && (
        <span className="absolute -left-3 -top-3 z-20 flex h-6 min-w-6 items-center justify-center px-1 font-mono text-[11px] font-bold shadow-[2px_2px_0_#171717]">
          {badge}
        </span>
      )}
    </div>
  );
}
