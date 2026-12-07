import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ConsentPreview, ETHICAL, ORIGINAL, type Cfg } from "../components/ConsentPreview";
import { Btn, Label } from "../components/ui";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------ scoring */

function scoreOf(c: Cfg) {
  const parts = [
    { k: "Button prominence", max: 20, v: ((100 - c.prominence) / 100) * 20, bad: c.prominence >= 40, flag: "Unequal button prominence" },
    { k: "Button wording", max: 15, v: { manip: 0, neutral: 12, clear: 15 }[c.wording], bad: c.wording === "manip", flag: "Confirmshaming copy" },
    { k: "Choice visibility", max: 15, v: { buried: 0, link: 8, equal: 15 }[c.visibility], bad: c.visibility === "buried", flag: "Reject option buried" },
    { k: "Spacing", max: 10, v: (c.spacing / 100) * 10, bad: c.spacing < 25, flag: "Cramped targets · mis-click risk" },
    { k: "Text clarity", max: 15, v: (c.clarity / 100) * 15, bad: c.clarity < 34, flag: "Legalese & low contrast" },
    { k: "Consent options", max: 15, v: { bundled: 0, preticked: 6, granular: 15 }[c.consent], bad: c.consent !== "granular", flag: c.consent === "bundled" ? "Bundled all-or-nothing consent" : "Pre-ticked consent" },
    { k: "Interface hierarchy", max: 10, v: { persuasive: 0, balanced: 7, informative: 10 }[c.hierarchy], bad: c.hierarchy === "persuasive", flag: "Marketing-led hierarchy" },
  ];
  const total = Math.round(parts.reduce((a, p) => a + p.v, 0));
  return { total, parts };
}

/* ------------------------------------------------------------ controls */

function Control({ n, title, readout, hint, children }: { n: string; title: string; readout: string; hint: string; children: ReactNode }) {
  return (
    <div className="border-b border-ink/15 px-6 py-5">
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <Label className="text-stone">{n}</Label>
          <span className="font-serif text-[1.55rem] leading-none">{title}</span>
        </div>
        <span className="bg-ink px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime">{readout}</span>
      </div>
      <div className="mt-4">{children}</div>
      <p className="mt-3 text-[12.5px] leading-snug text-ink/60">{hint}</p>
    </div>
  );
}

function Seg<T extends string>({ value, options, onChange }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="grid border border-ink" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }} role="radiogroup">
      {options.map((o, i) => (
        <button
          key={o.v}
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={cn(
            "px-1.5 py-2.5 font-mono text-[10px] uppercase leading-tight tracking-[0.08em] transition-colors duration-300",
            i > 0 && "border-l border-ink",
            value === o.v ? "bg-ink text-lime" : "hover:bg-lime/60",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Slide({ value, onChange, left, right, label }: { value: number; onChange: (n: number) => void; left: string; right: string; label: string }) {
  return (
    <div>
      <input type="range" min={0} max={100} value={value} onChange={(e) => onChange(Number(e.target.value))} className="range" aria-label={label} />
      <div className="mt-1 flex justify-between font-mono text-[9.5px] uppercase tracking-wider text-stone">
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------- compare slider */

function CompareSlider({ a, b }: { a: ReactNode; b: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(100);
  const [drag, setDrag] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setPos(50), 250);
    return () => clearTimeout(t);
  }, []);

  const setFromX = (x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(98, Math.max(2, ((x - r.left) / r.width) * 100)));
  };
  const down = (e: PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDrag(true);
    setFromX(e.clientX);
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
  };

  return (
    <div ref={box} className="relative select-none">
      <div>{b}</div>
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, transition: drag ? "none" : "clip-path .9s cubic-bezier(.2,.8,.2,1)" }}
      >
        <div className="h-full [&>div]:h-full">{a}</div>
      </div>
      <span className="pointer-events-none absolute left-3 top-3 z-20 bg-coral px-2 py-1 font-mono text-[10px] font-bold tracking-wider">ORIGINAL</span>
      <span className="pointer-events-none absolute right-3 top-3 z-20 bg-lime px-2 py-1 font-mono text-[10px] font-bold tracking-wider">YOUR REDESIGN</span>
      {/* handle */}
      <div
        className="absolute inset-y-0 z-20 w-10 -translate-x-1/2 cursor-ew-resize touch-none"
        style={{ left: `${pos}%`, transition: drag ? "none" : "left .9s cubic-bezier(.2,.8,.2,1)" }}
        onPointerDown={down}
        onPointerMove={(e) => drag && setFromX(e.clientX)}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
        onKeyDown={key}
        role="slider"
        tabIndex={0}
        aria-label="Compare original and redesign"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        data-cursor="DRAG"
      >
        <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-ink" />
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 rotate-45 items-center justify-center border-2 border-ink bg-lime shadow-[3px_3px_0_#171717]">
          <span className="-rotate-45 font-mono text-[13px] font-bold">↔</span>
        </span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- page */

type View = "original" | "redesign" | "compare";

export default function Lab() {
  const { labBest, setLabBest } = useStore();
  const [cfg, setCfg] = useState<Cfg>(ORIGINAL);
  const [view, setView] = useState<View>("redesign");
  const set = <K extends keyof Cfg>(k: K, v: Cfg[K]) => setCfg((c) => ({ ...c, [k]: v }));

  const { total, parts } = scoreOf(cfg);
  const origScore = scoreOf(ORIGINAL).total;
  useEffect(() => setLabBest(total), [total, setLabBest]);

  const verdict = total >= 85 ? "Transparent" : total >= 60 ? "Improving" : total >= 30 ? "Still pushy" : "Manipulative";
  const tone = total >= 85 ? "bg-lime text-ink" : total >= 60 ? "bg-cobalt text-ivory" : total >= 30 ? "bg-coral text-ink" : "bg-ink text-ivory";

  return (
    <div className="pt-[68px]">
      {/* header strip */}
      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-[1480px] gap-6 px-5 py-8 md:px-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Label className="text-stone">03 — THE SIGNATURE EXPERIMENT</Label>
            <h1 className="mt-3 font-serif text-[clamp(3rem,8vw,7.4rem)] leading-[0.86] tracking-[-0.03em]">
              Redesign <em className="text-cobalt">lab.</em>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
              This cookie dialog is manipulative by default. Use the controls to rebuild it — the preview updates live. Then compare against the original.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1480px] lg:grid-cols-[410px_1fr]">
        {/* LEFT: controls */}
        <aside className="order-2 border-ink lg:order-1 lg:sticky lg:top-[68px] lg:h-[calc(100vh-68px)] lg:overflow-y-auto lg:border-r no-scrollbar">
          <div className="flex items-center justify-between border-b border-ink bg-ink px-6 py-3 text-ivory">
            <Label className="text-lime">DESIGN CONTROLS</Label>
            <Label className="text-ivory/50">7 PARAMETERS</Label>
          </div>

          <Control n="C1" title="Button prominence" readout={cfg.prominence < 20 ? "Equal" : cfg.prominence < 60 ? "Tilted" : "Dominant"} hint="How much louder “accept” is than “reject”. Equal weight means equal respect.">
            <Slide value={cfg.prominence} onChange={(v) => set("prominence", v)} left="Equal" right="Accept dominates" label="Button prominence" />
          </Control>

          <Control n="C2" title="Button wording" readout={cfg.wording} hint="Neutral verbs describe the action. Emotional wording judges the person pressing it.">
            <Seg
              value={cfg.wording}
              onChange={(v) => set("wording", v)}
              options={[
                { v: "manip", label: "Guilt-trip" },
                { v: "neutral", label: "Neutral" },
                { v: "clear", label: "Descriptive" },
              ]}
            />
          </Control>

          <Control n="C3" title="Choice visibility" readout={cfg.visibility} hint="Where “reject” lives. Buried choices take many clicks; equal choices take one.">
            <Seg
              value={cfg.visibility}
              onChange={(v) => set("visibility", v)}
              options={[
                { v: "buried", label: "Buried" },
                { v: "link", label: "Visible link" },
                { v: "equal", label: "Same level" },
              ]}
            />
          </Control>

          <Control n="C4" title="Spacing" readout={`${Math.round(6 + cfg.spacing * 0.2)}px gap`} hint="Cramped layouts invite accidental clicks. Generous space lets people aim.">
            <Slide value={cfg.spacing} onChange={(v) => set("spacing", v)} left="Cramped" right="Generous" label="Spacing" />
          </Control>

          <Control n="C5" title="Text clarity" readout={cfg.clarity < 34 ? "Legalese" : cfg.clarity < 67 ? "Standard" : "Plain"} hint="Drag right: copy is rewritten in plain language and contrast and size increase.">
            <Slide value={cfg.clarity} onChange={(v) => set("clarity", v)} left="Legalese" right="Plain language" label="Text clarity" />
          </Control>

          <Control n="C6" title="Consent options" readout={cfg.consent} hint="Bundled and pre-ticked defaults decide for you. Granular, off-by-default options let you decide.">
            <Seg
              value={cfg.consent}
              onChange={(v) => set("consent", v)}
              options={[
                { v: "bundled", label: "All-or-nothing" },
                { v: "preticked", label: "Pre-ticked" },
                { v: "granular", label: "Off by default" },
              ]}
            />
          </Control>

          <Control n="C7" title="Interface hierarchy" readout={cfg.hierarchy} hint="What the dialog leads with: a marketing pitch, or the actual decision and what it means.">
            <Seg
              value={cfg.hierarchy}
              onChange={(v) => set("hierarchy", v)}
              options={[
                { v: "persuasive", label: "Persuasive" },
                { v: "balanced", label: "Balanced" },
                { v: "informative", label: "Info-first" },
              ]}
            />
          </Control>

          <div className="flex flex-wrap gap-3 p-6">
            <Btn variant="lime" size="sm" onClick={() => setCfg(ETHICAL)} cursor="APPLY">
              Ethical preset
            </Btn>
            <Btn variant="outline" size="sm" arrow={false} onClick={() => setCfg(ORIGINAL)}>
              ↺ Reset to original
            </Btn>
          </div>
        </aside>

        {/* RIGHT: preview */}
        <section className="order-1 min-w-0 p-5 md:p-8 lg:order-2">
          {/* toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-grid grid-cols-3 border border-ink" role="tablist">
              {(
                [
                  ["original", "Original"],
                  ["redesign", "Your redesign"],
                  ["compare", "Slide compare"],
                ] as [View, string][]
              ).map(([v, l], i) => (
                <button
                  key={v}
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={cn(
                    "px-3 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors duration-300 sm:px-4",
                    i > 0 && "border-l border-ink",
                    view === v ? "bg-ink text-ivory" : "hover:bg-lime/60",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="blink h-2 w-2 rounded-full bg-coral" />
              <Label>LIVE PREVIEW · FICTIONAL PUBLISHER</Label>
            </div>
          </div>

          {/* preview frame */}
          <div className="mt-5 border border-ink bg-white shadow-[10px_10px_0_0_#171717]">
            <div className="flex items-center gap-3 border-b border-ink bg-ivory px-3 py-2">
              <div className="flex gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
              </div>
              <div className="flex-1 truncate border border-ink/15 bg-white/70 px-2 py-0.5 font-mono text-[10px] text-stone">theparcel.example/culture/2026</div>
              <span className={cn("px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-wider", view === "original" ? "bg-coral" : view === "redesign" ? "bg-lime" : "bg-ink text-ivory")}>
                {view === "original" ? "ORIGINAL" : view === "redesign" ? "REDESIGN" : "COMPARE"}
              </span>
            </div>
            <div key={view} className="fade-in">
              {view === "original" && <ConsentPreview cfg={ORIGINAL} />}
              {view === "redesign" && <ConsentPreview cfg={cfg} />}
              {view === "compare" && <CompareSlider a={<ConsentPreview cfg={ORIGINAL} />} b={<ConsentPreview cfg={cfg} />} />}
            </div>
          </div>
          <p className="mt-3 font-mono text-[10.5px] tracking-wider text-stone">
            {view === "compare" ? "DRAG THE HANDLE ← → OR USE ARROW KEYS TO COMPARE." : "THE PREVIEW IS FULLY CLICKABLE — TRY THE BUTTONS AND SWITCHES."}
          </p>

          {/* detector */}
          <div className="mt-10 grid gap-8 xl:grid-cols-[320px_1fr]">
            <div className={cn("relative overflow-hidden p-6 transition-colors duration-700", tone)}>
              <Label className="opacity-70">ETHICS SCORE</Label>
              <div className="mt-2 flex items-end gap-2">
                <span className="font-serif text-[7rem] leading-[0.8] tabular-nums">{total}</span>
                <span className="pb-1 font-mono text-sm opacity-70">/100</span>
              </div>
              <div className="mt-4 h-2 w-full bg-current/20">
                <div className="h-full bg-current transition-all duration-700 ease-out" style={{ width: `${total}%` }} />
              </div>
              <div className="mt-4 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider">
                <span>{verdict}</span>
                <span className="opacity-70">
                  {total >= origScore ? "+" : ""}
                  {total - origScore} vs original
                </span>
              </div>
              <div className="mt-3 font-mono text-[10px] tracking-wider opacity-60">BEST THIS DEVICE · {Math.max(labBest, total)}</div>
            </div>

            <div>
              <div className="flex items-center justify-between border-b border-ink pb-2">
                <Label>PATTERN DETECTOR</Label>
                <Label className="text-stone">{parts.filter((p) => p.bad).length} ACTIVE</Label>
              </div>
              <ul className="mt-2">
                {parts.map((p) => (
                  <li key={p.k} className="grid grid-cols-[22px_1fr_auto] items-center gap-3 border-b border-ink/10 py-2.5">
                    <span className={cn("flex h-5 w-5 items-center justify-center font-mono text-[11px] font-bold transition-colors duration-500", p.bad ? "bg-coral" : "bg-lime")}>{p.bad ? "!" : "✓"}</span>
                    <div>
                      <div className={cn("text-[14px] transition-all duration-300", p.bad ? "font-medium" : "text-ink/50 line-through decoration-ink/30")}>
                        {p.bad ? p.flag : p.k}
                      </div>
                      <div className="mt-1.5 h-[3px] w-full bg-ink/10">
                        <div className={cn("h-full transition-all duration-700", p.bad ? "bg-coral" : "bg-ink")} style={{ width: `${(p.v / p.max) * 100}%` }} />
                      </div>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-stone">
                      {Math.round(p.v)}/{p.max}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
