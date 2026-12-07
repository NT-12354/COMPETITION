import { useEffect, useMemo, useRef, useState } from "react";
import { CHALLENGES, type Challenge } from "../data/challenges";
import { CAT_BY_KEY } from "../data/categories";
import { ChCtx, type ChElement, type Phase } from "../components/challengeCore";
import { Arrow, Btn, Label, Mask, Reveal, useCountUp } from "../components/ui";
import { useNav } from "../lib/nav";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

type Mode = "intro" | Phase;

function rankFor(hits: number, patterns: number, falseFlags: number) {
  const r = hits / patterns;
  if (r === 1 && falseFlags === 0) return { t: "Flawless Eye", d: "Nothing got past you — and you didn't cry wolf." };
  if (r >= 0.8) return { t: "Pattern Hunter", d: "You see most of the machinery. A few quiet ones slipped through." };
  if (r >= 0.5) return { t: "Curious Observer", d: "Your instincts are good. The subtle patterns are where you're still persuadable." };
  return { t: "Still Persuadable", d: "That's the point of the museum. Review the verdicts below and go again." };
}

function ScoreRing({ pct, label }: { pct: number; label: string }) {
  const v = useCountUp(pct, 1300);
  const R = 52;
  const C = 2 * Math.PI * R;
  return (
    <div className="relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="8" />
        <circle cx="60" cy="60" r={R} fill="none" stroke="#D9F36A" strokeWidth="8" strokeDasharray={C} strokeDashoffset={C - (C * v) / 100} strokeLinecap="butt" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-serif text-5xl leading-none">{Math.round(v)}%</div>
        <Label className="mt-1 opacity-60">{label}</Label>
      </div>
    </div>
  );
}

export default function Experiments() {
  const { go } = useNav();
  const { attempts, addAttempt } = useStore();
  const [idx, setIdx] = useState(0);
  const [mode, setMode] = useState<Mode>("intro");
  const [flagged, setFlagged] = useState<string[]>([]);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);

  const ch: Challenge = CHALLENGES[idx];
  const patterns = ch.elements.filter((e) => e.pattern);
  const maxFlags = patterns.length + 2;
  const elementsMap = useMemo(() => Object.fromEntries(ch.elements.map((e) => [e.id, e])) as Record<string, ChElement>, [ch]);

  useEffect(() => {
    if (mode !== "inspect") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [mode]);

  const scrollTop = () => top.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const choose = (i: number) => {
    setIdx(i);
    setMode("intro");
    setFlagged([]);
    setSeconds(0);
    setNote(null);
  };

  const start = () => {
    setMode("inspect");
    setFlagged([]);
    setSeconds(0);
    scrollTop();
  };

  const toggle = (id: string) => {
    setNote(null);
    if (flagged.includes(id)) {
      setFlagged(flagged.filter((x) => x !== id));
    } else if (flagged.length >= maxFlags) {
      setShakeKey((k) => k + 1);
      setNote("You're out of flags. Remove one to place another.");
    } else {
      setFlagged([...flagged, id]);
    }
  };

  const hits = patterns.filter((e) => flagged.includes(e.id));
  const misses = patterns.filter((e) => !flagged.includes(e.id));
  const falseFlags = flagged.filter((id) => !elementsMap[id].pattern);
  const points = Math.max(0, hits.length * 100 - falseFlags.length * 40);
  const accuracy = Math.max(0, Math.round(((hits.length - falseFlags.length * 0.5) / patterns.length) * 100));

  const submit = () => {
    addAttempt({
      challengeId: ch.id,
      at: Date.now(),
      patterns: patterns.length,
      hits: hits.length,
      misses: misses.length,
      falseFlags: falseFlags.length,
      hitCats: hits.map((e) => e.category!),
      missCats: misses.map((e) => e.category!),
      score: points,
      seconds,
    });
    setMode("review");
    setTimeout(scrollTop, 50);
  };

  const another = () => {
    const done = new Set(attempts.map((a) => a.challengeId));
    done.add(ch.id);
    let next = CHALLENGES.findIndex((c, i) => i !== idx && !done.has(c.id));
    if (next < 0) next = (idx + 1) % CHALLENGES.length;
    setIdx(next);
    setFlagged([]);
    setSeconds(0);
    setNote(null);
    setMode("inspect");
    setTimeout(scrollTop, 50);
  };

  const rank = rankFor(hits.length, patterns.length, falseFlags.length);
  const mmss = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  const showVerdict = (id: string) => {
    setFocusId(id);
    document.querySelector(`[data-hot="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const Site = ch.Site;

  return (
    <div className="pt-[68px]">
      {/* header */}
      <section className="mx-auto max-w-[1480px] px-5 pb-10 pt-14 md:px-10 md:pt-20">
        <div className="flex items-center justify-between border-t border-ink pt-4">
          <Label>02 — THE EXPERIMENT</Label>
          <Label className="text-stone">3 CASE FILES · ~90 SECONDS EACH</Label>
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="font-serif text-[clamp(3.4rem,12vw,12rem)] leading-[0.82] tracking-[-0.03em] lg:col-span-8">
            <Mask>Spot the</Mask>
            <Mask delay={120}>
              <span className="italic text-coral">nudge.</span>
            </Mask>
          </h1>
          <Reveal delay={300} className="lg:col-span-4">
            <p className="text-[16px] leading-relaxed text-ink/75">
              Inspect a real-looking website. Flag everything you think is steering the visitor — but your flags are limited, and false alarms cost points.
            </p>
          </Reveal>
        </div>

        {/* case tabs */}
        <div ref={top} className="mt-12 grid scroll-mt-24 grid-cols-1 border border-ink sm:grid-cols-3">
          {CHALLENGES.map((c, i) => {
            const done = attempts.some((a) => a.challengeId === c.id);
            return (
              <button
                key={c.id}
                onClick={() => choose(i)}
                className={cn(
                  "group relative flex items-center justify-between gap-3 border-b border-ink p-4 text-left transition-colors last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0",
                  i === idx ? "bg-ink text-ivory" : "hover:bg-lime",
                )}
              >
                <div>
                  <Label className={i === idx ? "text-lime" : "text-stone"}>{c.code}</Label>
                  <div className="mt-1.5 font-serif text-2xl leading-none">{c.title}</div>
                </div>
                <span className={cn("flex h-7 w-7 items-center justify-center border font-mono text-[11px]", done ? "border-lime bg-lime text-ink" : "border-current opacity-50")}>
                  {done ? "✓" : i + 1}
                </span>
                {i === idx && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-lime" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* stage */}
      <section className="mx-auto max-w-[1480px] px-5 pb-28 md:px-10">
        {mode === "intro" && (
          <div key={`intro-${ch.id}`} className="fade-in grid gap-px border border-ink bg-ink lg:grid-cols-12">
            <div className={cn("p-8 md:p-12 lg:col-span-7", ch.accent)}>
              <Label>{ch.code} · BRIEFING</Label>
              <h2 className="mt-6 font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.9]">
                {ch.title} <span className="italic opacity-70">— {ch.brand}</span>
              </h2>
              <p className="mt-6 max-w-lg text-[18px] leading-relaxed">{ch.mission}</p>
              <div className="mt-10">
                <Btn variant={ch.id === "voyago" ? "ivory" : "ink"} size="lg" onClick={start}>
                  BEGIN INSPECTION
                </Btn>
              </div>
            </div>
            <div className="bg-ivory p-8 md:p-12 lg:col-span-5">
              <Label className="text-stone">HOW IT WORKS</Label>
              <ol className="mt-6 space-y-6">
                {[
                  ["Hover", "Interface elements outline themselves when you can flag them."],
                  ["Flag", `Click to flag what you think is manipulative. You have ${maxFlags} flags.`],
                  ["Submit", `${patterns.length} patterns are hidden. Some elements are perfectly fair — flagging those costs you.`],
                ].map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[40px_1fr] gap-3 border-t border-ink pt-4">
                    <Label>0{i + 1}</Label>
                    <div>
                      <div className="font-serif text-3xl leading-none">{t}</div>
                      <p className="mt-2 text-[14px] text-ink/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {mode !== "intro" && (
          <ChCtx.Provider value={{ phase: mode, elements: elementsMap, flagged, toggle, focusId }}>
            <div key={`stage-${ch.id}-${mode === "review" ? "r" : "i"}`} className="fade-in grid gap-8 lg:grid-cols-12">
              <div className="relative lg:col-span-8">
                <div className="mb-3 flex items-center justify-between">
                  <Label>{mode === "inspect" ? "INSPECTING — CLICK ELEMENTS TO FLAG" : "AUDIT COMPLETE"}</Label>
                  <Label className="text-stone">{ch.brand.toUpperCase()} · FICTIONAL</Label>
                </div>
                <div className="relative">
                  <Site />
                  {mode === "review" && <div className="sweep pointer-events-none absolute inset-x-0 z-30 h-1 bg-lime shadow-[0_0_30px_6px_#D9F36A]" />}
                </div>
              </div>

              {/* sidebar */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  {mode === "inspect" ? (
                    <div key={shakeKey} className={cn("border border-ink bg-white p-5", shakeKey > 0 && "shake")}>
                      <div className="flex items-center justify-between">
                        <Label>EVIDENCE BOARD</Label>
                        <Label className="tabular-nums text-stone">⏱ {mmss}</Label>
                      </div>
                      <p className="mt-3 text-[14px] leading-snug text-ink/75">{ch.mission}</p>

                      <div className="mt-5 flex items-center justify-between">
                        <Label className="text-stone">FLAGS</Label>
                        <Label>
                          {maxFlags - flagged.length} / {maxFlags} LEFT
                        </Label>
                      </div>
                      <div className="mt-2 flex gap-1.5">
                        {Array.from({ length: maxFlags }).map((_, i) => (
                          <span key={i} className={cn("h-3 flex-1 border border-ink transition-colors duration-300", i < flagged.length ? "bg-coral" : "bg-transparent")} />
                        ))}
                      </div>
                      <div className="mt-2 font-mono text-[10px] tracking-wider text-stone">{patterns.length} PATTERNS HIDDEN ON THIS PAGE</div>

                      <div className="mt-5 min-h-[120px] space-y-1.5">
                        {flagged.length === 0 && (
                          <div className="border border-dashed border-ink/30 p-4 text-center font-mono text-[10.5px] tracking-wider text-stone">NO EVIDENCE YET — HOVER THE PAGE</div>
                        )}
                        {flagged.map((id, i) => (
                          <button
                            key={id}
                            onClick={() => toggle(id)}
                            onMouseEnter={() => setFocusId(id)}
                            onMouseLeave={() => setFocusId(null)}
                            className="pop group flex w-full items-center gap-3 border border-ink/20 px-3 py-2 text-left text-[13px] transition-colors hover:border-ink hover:bg-coral/10"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-coral font-mono text-[10px] font-bold">{i + 1}</span>
                            <span className="flex-1 leading-tight">{elementsMap[id].label}</span>
                            <span className="font-mono text-[10px] text-stone group-hover:text-ink">✕</span>
                          </button>
                        ))}
                      </div>
                      {note && <div className="swap mt-3 font-mono text-[10.5px] tracking-wider text-coral">{note}</div>}

                      <div className="mt-5 flex flex-col gap-2">
                        <Btn variant="ink" disabled={flagged.length === 0} onClick={submit} className="w-full">
                          SUBMIT FINDINGS
                        </Btn>
                        <button
                          onClick={() => setFlagged([])}
                          disabled={flagged.length === 0}
                          className="py-2 font-mono text-[10.5px] tracking-wider text-stone underline underline-offset-4 hover:text-ink disabled:opacity-30"
                        >
                          CLEAR ALL FLAGS
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="border border-ink bg-ink p-6 text-ivory">
                      <Label className="text-lime">YOUR RESULT · {ch.code}</Label>
                      <div className="mt-5 flex items-center gap-5">
                        <ScoreRing pct={accuracy} label="ACCURACY" />
                        <div>
                          <div className="font-serif text-4xl leading-[0.9]">{rank.t}</div>
                          <div className="mt-2 font-mono text-[11px] tracking-wider text-lime">{points} PTS</div>
                        </div>
                      </div>
                      <p className="mt-4 text-[14px] leading-snug text-ivory/70">{rank.d}</p>
                      <div className="mt-5 grid grid-cols-3 border-t border-ivory/20 pt-4 text-center">
                        {[
                          ["CAUGHT", hits.length, "text-lime"],
                          ["MISSED", misses.length, "text-coral"],
                          ["FALSE", falseFlags.length, "text-ivory"],
                        ].map(([l, n, c]) => (
                          <div key={l as string}>
                            <div className={cn("font-serif text-5xl leading-none", c as string)}>{n}</div>
                            <Label className="mt-1 text-ivory/50">{l}</Label>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-col gap-2">
                        <Btn variant="lime" onClick={another} className="w-full">
                          TRY ANOTHER CHALLENGE
                        </Btn>
                        <Btn variant="outlineLight" onClick={() => go("/profile")} className="w-full">
                          VIEW AWARENESS PROFILE
                        </Btn>
                      </div>
                    </div>
                  )}
                </div>
              </aside>
            </div>

            {/* verdicts */}
            {mode === "review" && (
              <div className="mt-20">
                <div className="flex items-end justify-between border-t border-ink pt-4">
                  <Label>THE VERDICTS</Label>
                  <Label className="text-stone">HOVER A CARD TO LOCATE IT · CLICK TO JUMP</Label>
                </div>
                <div className="mt-8 grid gap-px border border-ink bg-ink md:grid-cols-2">
                  {[...ch.elements]
                    .sort((a, b) => Number(b.pattern) - Number(a.pattern))
                    .map((e, i) => {
                      const f = flagged.includes(e.id);
                      const status = e.pattern ? (f ? "CAUGHT" : "MISSED") : f ? "FALSE ALARM" : "FAIR DESIGN";
                      const tone =
                        status === "CAUGHT" ? "bg-lime text-ink" : status === "MISSED" ? "bg-coral text-ink" : status === "FALSE ALARM" ? "bg-ink text-ivory border border-ivory/40" : "bg-ivory text-ink border border-ink";
                      return (
                        <button
                          key={e.id}
                          onClick={() => showVerdict(e.id)}
                          onMouseEnter={() => setFocusId(e.id)}
                          onMouseLeave={() => setFocusId(null)}
                          className="fade-in bg-ivory p-6 text-left transition-colors duration-300 hover:bg-white"
                          style={{ animationDelay: `${i * 70}ms` }}
                          data-cursor="LOCATE"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className={cn("px-2 py-1 font-mono text-[10px] font-bold tracking-wider", tone)}>{status}</span>
                            {e.category && <Label className="text-stone">{CAT_BY_KEY[e.category].label.toUpperCase()}</Label>}
                          </div>
                          <div className="mt-4 font-serif text-[2rem] leading-[0.95]">{e.label}</div>
                          <div className="mt-3 font-mono text-[11px] tracking-wider text-cobalt">{e.principle.toUpperCase()}</div>
                          <p className="mt-2 text-[14px] leading-relaxed text-ink/75">
                            <span className="font-semibold text-ink">{e.pattern ? "Why it works: " : "Why it's fine: "}</span>
                            {e.why}
                          </p>
                        </button>
                      );
                    })}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <Btn variant="ink" onClick={another}>
                    TRY ANOTHER CHALLENGE
                  </Btn>
                  <Btn variant="outline" onClick={() => go("/lab")} arrow={false}>
                    REDESIGN IT IN THE LAB <Arrow />
                  </Btn>
                </div>
              </div>
            )}
          </ChCtx.Provider>
        )}
      </section>
    </div>
  );
}
