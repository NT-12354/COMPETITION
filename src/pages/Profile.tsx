import { useMemo } from "react";
import { CATEGORIES, type CatKey } from "../data/categories";
import { CHALLENGES } from "../data/challenges";
import { EXHIBIT_BY_ID } from "../data/exhibits";
import { Btn, Label, Mask, Reveal, useCountUp, useInView } from "../components/ui";
import { useNav } from "../lib/nav";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

function Bar({ pct, className, delay = 0 }: { pct: number; className?: string; delay?: number }) {
  const [ref, shown] = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="h-2.5 w-full bg-ink/10">
      <div className={cn("h-full", className)} style={{ width: shown ? `${pct}%` : "0%", transition: `width 1.2s ${delay}ms cubic-bezier(.2,.8,.2,1)` }} />
    </div>
  );
}

function Ring({ pct, size = 280 }: { pct: number; size?: number }) {
  const v = useCountUp(pct, 1600);
  const R = 90;
  const C = 2 * Math.PI * R;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle cx="100" cy="100" r={R} fill="none" stroke="#171717" strokeOpacity=".12" strokeWidth="14" />
        <circle cx="100" cy="100" r={R} fill="none" stroke="#565BFF" strokeWidth="14" strokeDasharray={C} strokeDashoffset={C - (C * v) / 100} />
        <circle cx="100" cy="100" r={R - 22} fill="none" stroke="#171717" strokeDasharray="2 6" strokeOpacity=".4" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-serif text-[5.5rem] leading-none">{Math.round(v)}<span className="text-coral">%</span></div>
        <Label className="mt-1 text-stone">PATTERN RECALL</Label>
      </div>
    </div>
  );
}

function levelFor(pct: number, n: number) {
  if (n === 0) return "Unassessed";
  if (pct >= 90) return "Pattern Whisperer";
  if (pct >= 70) return "Sharp Observer";
  if (pct >= 45) return "Emerging Skeptic";
  return "Easily Nudged";
}

export default function Profile() {
  const { go } = useNav();
  const { attempts, reset, labBest } = useStore();

  const stats = useMemo(() => {
    const n = attempts.length;
    const patterns = attempts.reduce((a, x) => a + x.patterns, 0);
    const hits = attempts.reduce((a, x) => a + x.hits, 0);
    const falseFlags = attempts.reduce((a, x) => a + x.falseFlags, 0);
    const score = attempts.reduce((a, x) => a + x.score, 0);
    const seen: Partial<Record<CatKey, number>> = {};
    const got: Partial<Record<CatKey, number>> = {};
    attempts.forEach((a) => {
      a.hitCats.forEach((c) => {
        seen[c] = (seen[c] ?? 0) + 1;
        got[c] = (got[c] ?? 0) + 1;
      });
      a.missCats.forEach((c) => (seen[c] = (seen[c] ?? 0) + 1));
    });
    const pct = patterns ? Math.round((hits / patterns) * 100) : 0;
    const recognised = CATEGORIES.filter((c) => (got[c.key] ?? 0) > 0);
    const weak = CATEGORIES.filter((c) => (seen[c.key] ?? 0) > 0)
      .map((c) => ({ c, r: (got[c.key] ?? 0) / (seen[c.key] ?? 1), seen: seen[c.key] ?? 0 }))
      .sort((a, b) => a.r - b.r || b.seen - a.seen)[0];
    const doneIds = new Set(attempts.map((a) => a.challengeId));
    const nextCase = CHALLENGES.find((c) => !doneIds.has(c.id));
    return { n, patterns, hits, falseFlags, score, seen, got, pct, recognised, weak, nextCase };
  }, [attempts]);

  const recent = attempts.slice(-8);

  const openExhibit = (id: string) => {
    try {
      sessionStorage.setItem("cs.open", id);
    } catch {
      /* ignore */
    }
    go("/explore");
  };

  // recommendation
  let rec: { kicker: string; title: string; body: string; cta: string; action: () => void };
  if (stats.n === 0) {
    rec = {
      kicker: "START HERE",
      title: "You haven't been audited yet.",
      body: "Take your first case file. It takes about ninety seconds, and your profile will fill in as you go.",
      cta: "TAKE THE 90-SECOND TEST",
      action: () => go("/experiments"),
    };
  } else if (stats.weak && stats.weak.r < 1) {
    const w = stats.weak.c;
    rec = {
      kicker: "YOUR BLIND SPOT",
      title: `Work on spotting ${w.label.toLowerCase()}.`,
      body: `${w.blurb} You caught ${stats.got[w.key] ?? 0} of ${stats.seen[w.key]} instances so far.${w.exhibit ? ` Exhibit ${w.exhibit} isolates this technique so you can feel it work.` : " Redesign a pattern like this in the lab to see what the honest version looks like."}`,
      cta: w.exhibit ? `REVISIT EXHIBIT ${w.exhibit} — ${EXHIBIT_BY_ID[w.exhibit].title.toUpperCase()}` : "OPEN THE REDESIGN LAB",
      action: () => (w.exhibit ? openExhibit(w.exhibit) : go("/lab")),
    };
  } else if (stats.nextCase) {
    rec = {
      kicker: "NEXT CHALLENGE",
      title: "Clean sweep so far. Try a new case.",
      body: `You've found every pattern you've met. ${stats.nextCase.code} — ${stats.nextCase.title} has different tricks waiting.`,
      cta: "OPEN NEXT CASE",
      action: () => go("/experiments"),
    };
  } else {
    rec = {
      kicker: "GRADUATE LEVEL",
      title: "You see the machinery. Now build the alternative.",
      body: "Every case file caught. The next step is moving from detecting manipulation to designing honest interfaces.",
      cta: "OPEN THE REDESIGN LAB",
      action: () => go("/lab"),
    };
  }

  const level = levelFor(stats.pct, stats.n);

  return (
    <div className="pt-[68px]">
      <section className="mx-auto max-w-[1480px] px-5 pb-16 pt-14 md:px-10 md:pt-20">
        <div className="flex items-center justify-between border-t border-ink pt-4">
          <Label>04 — AWARENESS PROFILE</Label>
          <Label className="text-stone">STORED ON THIS DEVICE ONLY</Label>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[clamp(3.4rem,11vw,11rem)] leading-[0.84] tracking-[-0.03em]">
              <Mask>Your</Mask>
              <Mask delay={100}>
                <span className="italic text-cobalt">awareness</span>
              </Mask>
              <Mask delay={200}>profile.</Mask>
            </h1>
            <Reveal delay={400} className="mt-8 flex flex-wrap items-center gap-4">
              <span className="bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-lime">LEVEL · {level}</span>
              <Label className="text-stone">{stats.n === 0 ? "NO DATA YET" : `${stats.n} CASE${stats.n === 1 ? "" : "S"} AUDITED`}</Label>
            </Reveal>
          </div>
          <Reveal delay={300} className="flex justify-center lg:col-span-5 lg:justify-end">
            <Ring pct={stats.pct} />
          </Reveal>
        </div>
      </section>

      {/* KPIs */}
      <section className="border-y border-ink">
        <div className="mx-auto grid max-w-[1480px] grid-cols-2 lg:grid-cols-4">
          {[
            ["TOTAL CHALLENGES COMPLETED", String(stats.n).padStart(2, "0"), `of ${CHALLENGES.length} unique cases available`],
            ["PATTERNS CORRECTLY IDENTIFIED", `${stats.hits}`, `out of ${stats.patterns} encountered`],
            ["CATEGORIES RECOGNISED", `${stats.recognised.length}`, `of ${CATEGORIES.length} manipulation types`],
            ["FALSE ALARMS", `${stats.falseFlags}`, stats.n ? "fair elements wrongly flagged" : "none yet"],
          ].map(([l, v, s], i) => (
            <Reveal key={l} delay={i * 80} className={cn("border-ink p-6 md:p-8", i % 2 === 0 && "border-r", i < 2 && "border-b lg:border-b-0", i === 1 && "lg:border-r", i === 2 && "border-b-0")}>
              <Label className="text-stone">{l}</Label>
              <div className="mt-4 font-serif text-[clamp(4rem,8vw,7rem)] leading-[0.85]">{v}</div>
              <div className="mt-3 text-[13px] text-ink/60">{s}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* breakdown */}
      <section className="mx-auto grid max-w-[1480px] gap-14 px-5 py-20 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal className="flex items-end justify-between border-t border-ink pt-4">
            <Label>PERFORMANCE BREAKDOWN · BY PATTERN</Label>
            <Label className="text-stone">CAUGHT / ENCOUNTERED</Label>
          </Reveal>
          <ul className="mt-4">
            {CATEGORIES.map((c, i) => {
              const seen = stats.seen[c.key] ?? 0;
              const got = stats.got[c.key] ?? 0;
              const pct = seen ? Math.round((got / seen) * 100) : 0;
              const status = !seen ? "NOT YET SEEN" : pct === 100 ? "RECOGNISED" : got > 0 ? "PARTIAL" : "BLIND SPOT";
              return (
                <li key={c.key} className="border-b border-ink/15 py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <Label className="text-stone">{String(i + 1).padStart(2, "0")}</Label>
                      <span className={cn("font-serif text-[1.9rem] leading-none", !seen && "text-ink/35")}>{c.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "px-1.5 py-1 font-mono text-[9.5px] font-bold tracking-wider",
                          status === "RECOGNISED" && "bg-lime",
                          status === "PARTIAL" && "bg-cobalt text-ivory",
                          status === "BLIND SPOT" && "bg-coral",
                          status === "NOT YET SEEN" && "border border-ink/30 text-stone",
                        )}
                      >
                        {status}
                      </span>
                      <span className="w-10 text-right font-mono text-[12px] tabular-nums">{seen ? `${got}/${seen}` : "—"}</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Bar pct={pct} delay={i * 70} className={pct === 100 ? "bg-ink" : pct > 0 ? "bg-cobalt" : "bg-coral"} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <Reveal className="flex items-end justify-between border-t border-ink pt-4">
            <Label>ACCURACY BY ATTEMPT</Label>
            <Label className="text-stone">LAST {Math.max(recent.length, 0)}</Label>
          </Reveal>
          <div className="mb-8 mt-6 flex h-[260px] items-end gap-2 border-b border-ink">
            {recent.length === 0 && (
              <div className="flex h-full w-full items-center justify-center border border-dashed border-ink/30 font-mono text-[11px] tracking-wider text-stone">COMPLETE A CHALLENGE TO SEE YOUR CURVE</div>
            )}
            {recent.map((a, i) => {
              const pct = Math.round((a.hits / a.patterns) * 100);
              const ch = CHALLENGES.find((c) => c.id === a.challengeId);
              return (
                <BarCol key={a.at + "-" + i} pct={pct} delay={i * 80} label={ch?.code.replace("CASE ", "C") ?? "—"} />
              );
            })}
          </div>

          <Reveal className="mt-10 border border-ink p-5">
            <div className="flex items-center justify-between">
              <Label>COMPLETED CASES</Label>
              <Label className="text-stone">{new Set(attempts.map((a) => a.challengeId)).size} / {CHALLENGES.length}</Label>
            </div>
            <ul className="mt-3 space-y-2">
              {CHALLENGES.map((c) => {
                const best = attempts.filter((a) => a.challengeId === c.id).sort((a, b) => b.score - a.score)[0];
                return (
                  <li key={c.id} className="flex items-center justify-between gap-3 border-t border-ink/15 pt-2 text-[14px]">
                    <span className="flex items-center gap-2">
                      <span className={cn("h-2.5 w-2.5", best ? "bg-lime ring-1 ring-ink" : "ring-1 ring-ink/30")} />
                      {c.title}
                    </span>
                    <span className="font-mono text-[11px] text-stone">{best ? `BEST ${best.score} PTS` : "—"}</span>
                  </li>
                );
              })}
              <li className="flex items-center justify-between gap-3 border-t border-ink/15 pt-2 text-[14px]">
                <span className="flex items-center gap-2">
                  <span className={cn("h-2.5 w-2.5", labBest > 0 ? "bg-cobalt" : "ring-1 ring-ink/30")} />
                  Redesign Lab · ethics score
                </span>
                <span className="font-mono text-[11px] text-stone">BEST {labBest}/100</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* recommendation */}
      <section className="px-5 pb-24 md:px-10">
        <Reveal className="relative mx-auto max-w-[1480px] overflow-hidden bg-lime p-8 md:p-14">
          <div className="grain absolute inset-0" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Label>PERSONALISED RECOMMENDATION · {rec.kicker}</Label>
              <h2 className="mt-5 font-serif text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.9] tracking-[-0.02em]">{rec.title}</h2>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed">{rec.body}</p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Btn variant="ink" onClick={rec.action}>
                {rec.cta}
              </Btn>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 flex max-w-[1480px] flex-wrap items-center justify-between gap-4">
          <Btn variant="outline" size="lg" onClick={() => go("/experiments")}>
            RETAKE CHALLENGE
          </Btn>
          {stats.n > 0 && (
            <button
              onClick={() => {
                if (window.confirm("Clear your saved results from this device?")) reset();
              }}
              className="font-mono text-[10.5px] tracking-wider text-stone underline underline-offset-4 hover:text-ink"
            >
              CLEAR MY DATA
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function BarCol({ pct, delay, label }: { pct: number; delay: number; label: string }) {
  const [ref, shown] = useInView<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className="relative flex h-full flex-1 flex-col justify-end">
      <div className="mb-1 text-center font-mono text-[10.5px] tabular-nums">{pct}%</div>
      <div
        className={cn("w-full", pct >= 80 ? "bg-ink" : pct >= 50 ? "bg-cobalt" : "bg-coral")}
        style={{ height: shown ? `${Math.max(pct, 3) * 0.78}%` : "0%", transition: `height 1s ${delay}ms cubic-bezier(.2,.8,.2,1)` }}
      />
      <div className="absolute inset-x-0 -bottom-6 text-center font-mono text-[9.5px] tracking-wider text-stone">{label}</div>
    </div>
  );
}
