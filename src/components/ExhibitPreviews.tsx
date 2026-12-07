import { useEffect, useState } from "react";
import { useTick } from "./ui";
import { cn } from "../utils/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/* 001 — countdown that resets */
export function PreviewDeadline() {
  const t = useTick(450);
  const total = 14;
  const left = total - (t % (total + 2));
  const reset = left < 0;
  const v = Math.max(0, left);
  return (
    <div className="flex h-full flex-col justify-between p-5 text-ink">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
        <span>FLASH SALE ENDS IN</span>
        <span className={cn("bg-ink px-1.5 py-1 text-lime transition-opacity", reset ? "opacity-100" : "opacity-0")}>↻ RESET</span>
      </div>
      <div className="font-mono text-[clamp(2.6rem,6vw,4.6rem)] font-bold leading-none tracking-tight tabular-nums">
        00:{pad(Math.floor(v / 60))}:{pad(v % 60)}
      </div>
      <div>
        <div className="h-2 w-full bg-ink/15">
          <div className="h-full bg-ink transition-all duration-300" style={{ width: `${reset ? 100 : (v / total) * 100}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em]">
          <span>ONLY {2 + (t % 3 === 0 ? 1 : 0)} LEFT</span>
          <span className="opacity-60">(ALWAYS)</span>
        </div>
      </div>
    </div>
  );
}

/* 002 — tiny exit */
export function PreviewTinyExit() {
  return (
    <div className="relative flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[250px] bg-ivory p-4 text-ink">
        <div className="font-serif text-xl leading-none">We value your privacy</div>
        <div className="mt-2 space-y-1">
          <div className="h-1 w-full bg-ink/15" />
          <div className="h-1 w-4/5 bg-ink/15" />
        </div>
        <div className="mt-4 bg-cobalt py-3 text-center font-mono text-[11px] font-bold tracking-wider text-ivory">ACCEPT ALL</div>
        <div className="relative mt-3 text-right">
          <span className="relative inline-block font-mono text-[7px] text-stone/80 underline">no thanks</span>
          <span className="drift absolute -right-1 -top-1.5 h-4 w-14 rounded-full border border-coral" />
        </div>
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[9.5px] tracking-[0.14em] text-lime">FIND THE EXIT →</span>
    </div>
  );
}

/* 003 — guilt button */
const GUILT = ["No thanks, I hate saving money", "No, I prefer paying full price", "I'd rather stay uninformed", "No — I don't care about my health"];
export function PreviewGuilt() {
  const t = useTick(2200);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-5 text-ink">
      <div className="font-serif text-3xl leading-none">Wait — 50% off!</div>
      <div className="w-full max-w-[250px] bg-ink py-3 text-center font-mono text-[11px] font-bold tracking-wider text-ivory">YES, I WANT TO SAVE</div>
      <div key={t} className="swap max-w-[250px] text-center text-[11px] text-ink/70 underline underline-offset-2">
        {GUILT[t % GUILT.length]}
      </div>
    </div>
  );
}

/* 004 — endless exit */
export function PreviewEndless() {
  const t = useTick(700);
  const steps = 7;
  const cycle = t % 14;
  const step = cycle < 7 ? cycle : Math.max(0, 13 - cycle - 6); // walks forward then jumps back
  const back = cycle >= 7;
  return (
    <div className="flex h-full flex-col justify-between p-5 text-ivory">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
        <span>CANCEL MEMBERSHIP</span>
        <span className="text-lime">
          STEP {step + 1} OF {steps + (back ? 0 : Math.floor(step / 2))}
        </span>
      </div>
      <div className="flex items-end gap-1.5">
        {Array.from({ length: steps }).map((_, i) => (
          <div key={i} className="flex-1">
            <div
              className={cn("h-16 border border-ivory/60 transition-all duration-500", i <= step ? "bg-lime" : "bg-transparent")}
              style={{ height: 22 + i * 7 }}
            />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="font-serif text-xl leading-none">{back ? "Are you sure?" : "Just one more thing…"}</span>
        <span className="bg-ivory px-2 py-1.5 font-mono text-[9px] tracking-wider text-cobalt">KEEP MY PLAN</span>
      </div>
    </div>
  );
}

/* 005 — hidden cost */
export function PreviewHiddenCost() {
  const t = useTick(800);
  const phase = t % 7;
  const fees = [
    ["Service fee", 14],
    ["Facility fee", 9],
    ["Delivery", 6],
  ] as const;
  const shown = Math.max(0, Math.min(3, phase - 1));
  const sum = fees.slice(0, shown).reduce((a, f) => a + f[1], 0);
  return (
    <div className="flex h-full flex-col justify-between p-5 text-ink">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-[10px] tracking-[0.14em] text-stone">TICKET · ADVERTISED</div>
          <div className="font-serif text-6xl leading-none">$89</div>
        </div>
        <div className={cn("font-mono text-[10px] tracking-[0.14em] transition-opacity", shown === 3 ? "opacity-100" : "opacity-0")}>
          <span className="bg-coral px-1.5 py-1">+{Math.round((sum / 89) * 100)}%</span>
        </div>
      </div>
      <div className="space-y-1.5 border-t border-ink pt-3 font-mono text-[10.5px]">
        {fees.map((f, i) => (
          <div key={f[0]} className={cn("flex justify-between transition-all duration-500", i < shown ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0")}>
            <span>+ {f[0]}</span>
            <span>${f[1]}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-dashed border-ink/40 pt-1.5 font-bold">
          <span>TOTAL AT CHECKOUT</span>
          <span>${89 + sum}</span>
        </div>
      </div>
    </div>
  );
}

export const PREVIEWS = {
  "001": PreviewDeadline,
  "002": PreviewTinyExit,
  "003": PreviewGuilt,
  "004": PreviewEndless,
  "005": PreviewHiddenCost,
} as const;

export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
