import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Label } from "./ui";
import { cn } from "../utils/cn";

type Result = null | "accepted" | "rejected" | "managed";

export function CookieSim({ onExhibit }: { onExhibit: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const acceptRef = useRef<HTMLButtonElement>(null);
  const rejectRef = useRef<HTMLButtonElement>(null);
  const [result, setResult] = useState<Result>(null);
  const [xray, setXray] = useState(false);
  const [areas, setAreas] = useState({ a: 0, r: 0 });
  const [clock, setClock] = useState(0);

  // moving indicator: seconds the visitor has been "looking"
  useEffect(() => {
    const id = setInterval(() => setClock((c) => c + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    if (!xray) return;
    const measure = () => {
      const a = acceptRef.current?.getBoundingClientRect();
      const r = rejectRef.current?.getBoundingClientRect();
      if (a && r) setAreas({ a: Math.round(a.width * a.height), r: Math.round(r.width * r.height) });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [xray, result]);

  const onMove = (e: MouseEvent) => {
    const w = wrap.current;
    const c = card.current;
    if (!w || !c) return;
    const r = w.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(1100px) rotateY(${px * 7}deg) rotateX(${-py * 6}deg)`;
    // the reject link politely shies away from the cursor
    const rj = rejectRef.current;
    if (rj) {
      const b = rj.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width / 2);
      const dy = e.clientY - (b.top + b.height / 2);
      const d = Math.hypot(dx, dy);
      if (d < 110 && d > 1) {
        const f = (1 - d / 110) * 12;
        rj.style.translate = `${(-dx / d) * f}px ${(-dy / d) * f * 0.6}px`;
      } else rj.style.translate = "0 0";
    }
  };
  const onLeave = () => {
    if (card.current) card.current.style.transform = "";
    if (rejectRef.current) rejectRef.current.style.translate = "0 0";
  };

  const total = areas.a + areas.r || 1;
  const aPct = Math.round((areas.a / total) * 100);

  return (
    <div ref={wrap} onMouseMove={onMove} onMouseLeave={onLeave} className="relative">
      {/* caption bar */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="blink inline-block h-2 w-2 rounded-full bg-coral" />
          <Label>EDUCATIONAL SIMULATION</Label>
        </div>
        <Label className="text-stone">EXHIBIT 002 · PREVIEW</Label>
      </div>

      <div ref={card} className="relative transition-transform duration-200 ease-out will-change-transform">
        {/* offset shadow block */}
        <div className="absolute -bottom-3 -right-3 h-full w-full bg-cobalt" />
        <div className="absolute -left-3 top-8 hidden h-24 w-3 bg-coral sm:block" />

        <div className="relative border border-ink bg-ivory">
          {/* title bar */}
          <div className="flex items-center justify-between border-b border-ink px-4 py-2.5">
            <span className="font-mono text-[10px] tracking-[0.14em]">biscotti-co.example</span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-stone">T+{String(clock).padStart(2, "0")}s</span>
          </div>

          <div className="relative min-h-[360px] p-5 sm:p-6">
            {/* fake page behind */}
            <div className="space-y-2 opacity-60">
              <div className="h-5 w-1/2 bg-ink/20" />
              <div className="h-2 w-full bg-ink/10" />
              <div className="h-2 w-5/6 bg-ink/10" />
            </div>

            {result === null ? (
              <div className="fade-in relative mt-5 border border-ink bg-white p-5">
                <div className="font-serif text-[1.7rem] leading-none">We ♥ your privacy</div>
                <p className="mt-2 text-[12.5px] leading-snug text-ink/70">
                  We and our 214 partners use cookies to personalise ads and understand how you use this site. Tap to continue.
                </p>

                <div className="relative mt-4">
                  <button
                    ref={acceptRef}
                    onClick={() => setResult("accepted")}
                    data-cursor="ACCEPT"
                    className="pulse-ring group relative w-full overflow-hidden bg-cobalt py-4 font-mono text-[12.5px] font-bold uppercase tracking-[0.1em] text-ivory transition-transform duration-300 hover:scale-[1.015]"
                  >
                    <span className="relative z-10">Accept all &amp; continue</span>
                    <span className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/25 transition-all duration-700 group-hover:left-[120%]" />
                  </button>
                  {xray && (
                    <div className="pointer-events-none absolute inset-0 border-2 border-dashed border-coral bg-coral/10">
                      <span className="absolute -top-2.5 left-2 bg-coral px-1.5 py-0.5 font-mono text-[9px] text-ink">{areas.a.toLocaleString()} px²</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <button onClick={() => setResult("managed")} className="text-[10.5px] text-stone underline underline-offset-2 hover:text-ink">
                    manage preferences
                  </button>
                  <div className="relative">
                    <button
                      ref={rejectRef}
                      onClick={() => setResult("rejected")}
                      className="block text-[7px] leading-none text-stone/60 underline transition-[translate] duration-200 ease-out"
                      data-cursor="…there you are"
                    >
                      reject non-essential
                    </button>
                    {xray && (
                      <div className="pointer-events-none absolute -inset-1 border-2 border-dashed border-cobalt">
                        <span className="absolute -top-4 right-0 whitespace-nowrap bg-cobalt px-1.5 py-0.5 font-mono text-[9px] text-ivory">{areas.r} px²</span>
                      </div>
                    )}
                  </div>
                </div>

                {xray && (
                  <div className="fade-in mt-5 border-t border-ink pt-3">
                    <div className="flex justify-between font-mono text-[9.5px] tracking-wider">
                      <span>VISUAL WEIGHT</span>
                      <span>
                        ACCEPT {aPct}% / REJECT {100 - aPct}%
                      </span>
                    </div>
                    <div className="mt-1.5 flex h-2 w-full overflow-hidden">
                      <div className="bg-coral transition-all duration-700" style={{ width: `${aPct}%` }} />
                      <div className="flex-1 bg-cobalt" />
                    </div>
                    <div className="mt-1.5 font-mono text-[9px] text-stone">REJECT CONTRAST ≈ 2.3:1 · BELOW WCAG 4.5:1</div>
                  </div>
                )}
              </div>
            ) : (
              <div className="fade-in relative mt-5 border border-ink bg-ink p-5 text-ivory">
                <Label className="text-lime">
                  {result === "accepted" ? "RESULT · 1 CLICK" : result === "rejected" ? "RESULT · YOU LOOKED CLOSELY" : "RESULT · 3 MORE SCREENS"}
                </Label>
                <div className="mt-3 font-serif text-3xl leading-[0.95]">
                  {result === "accepted" && "Accepted. 214 partners, one tap."}
                  {result === "rejected" && "You found the exit."}
                  {result === "managed" && "Welcome to 14 pre-ticked toggles."}
                </div>
                <p className="mt-3 text-[12.5px] leading-snug text-ivory/70">
                  {result === "accepted" && "The button was 40× larger and the only thing that glowed. Rejecting would have required finding a 7px link."}
                  {result === "rejected" && "Most visitors never look there. The design counts on exactly that."}
                  {result === "managed" && "Rejecting from here takes at least four more clicks. Accepting still takes one."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => setResult(null)} className="bg-lime px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider text-ink hover:bg-ivory">
                    ↺ Rewind
                  </button>
                  <button onClick={onExhibit} className="border border-ivory/40 px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider hover:bg-ivory hover:text-ink">
                    Exhibit 002 →
                  </button>
                </div>
              </div>
            )}

            {/* moving visual indicator: attention scanner */}
            <div className="mt-5 flex items-center gap-3">
              <Label className="text-stone">ATTENTION</Label>
              <div className="relative h-px flex-1 bg-ink/25">
                <span
                  className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-coral transition-all duration-1000 ease-in-out"
                  style={{ left: result === "rejected" ? "88%" : clock % 6 < 3 ? "8%" : "12%" }}
                />
                <span className="absolute left-[8%] top-1/2 h-3 w-px -translate-y-1/2 bg-ink/40" />
                <span className="absolute left-[88%] top-1/2 h-3 w-px -translate-y-1/2 bg-ink/40" />
              </div>
              <Label className="text-stone">ACCEPT ← → REJECT</Label>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => setXray((x) => !x)}
          className={cn(
            "flex items-center gap-2 border px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
            xray ? "border-ink bg-ink text-lime" : "border-ink hover:bg-ink hover:text-ivory",
          )}
          aria-pressed={xray}
        >
          <span className={cn("h-2 w-2 rounded-full", xray ? "bg-lime" : "bg-ink/40")} />
          X-RAY {xray ? "ON" : "OFF"}
        </button>
        <Label className="max-w-[220px] text-right text-stone">TRY CLICKING THE TINY LINK. IT MOVES.</Label>
      </div>
    </div>
  );
}
