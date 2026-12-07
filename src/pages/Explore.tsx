import { useEffect, useState } from "react";
import { EXHIBITS, type Exhibit } from "../data/exhibits";
import { PREVIEWS } from "../components/ExhibitPreviews";
import { ExhibitDetail } from "../components/ExhibitDetail";
import { Arrow, Label, Marker, Mask, Reveal, Ticker } from "../components/ui";
import { useNav } from "../lib/nav";
import { Btn } from "../components/ui";
import { cn } from "../utils/cn";

/** Layout recipe per exhibit — deliberately asymmetric. */
const LAYOUT: Record<string, { col: string; h: string; mt: string; flip?: boolean }> = {
  "001": { col: "lg:col-span-7", h: "h-[300px] sm:h-[360px] lg:h-[420px]", mt: "" },
  "002": { col: "lg:col-span-5", h: "h-[280px] sm:h-[320px] lg:h-[340px]", mt: "lg:mt-32" },
  "003": { col: "lg:col-span-5 lg:col-start-2", h: "h-[280px] sm:h-[320px] lg:h-[360px]", mt: "lg:-mt-6" },
  "004": { col: "lg:col-span-6", h: "h-[300px] sm:h-[360px] lg:h-[400px]", mt: "lg:mt-24" },
  "005": { col: "lg:col-span-8", h: "h-[300px] sm:h-[360px] lg:h-[380px]", mt: "lg:mt-4" },
};

function ExhibitCard({ ex, onOpen, delay }: { ex: Exhibit; onOpen: () => void; delay: number }) {
  const Preview = PREVIEWS[ex.id];
  const L = LAYOUT[ex.id];
  const dark = ex.bg === "bg-ink" || ex.bg === "bg-cobalt";
  return (
    <Reveal delay={delay} className={cn(L.col, L.mt)}>
      <article
        onClick={onOpen}
        data-cursor="OPEN"
        className={cn("group relative cursor-pointer border transition-transform duration-500 hover:-translate-y-1.5", ex.bg, ex.fg, ex.id === "005" ? "border-ink" : "border-transparent")}
      >
        {/* meta */}
        <div className={cn("flex items-center justify-between border-b px-5 py-3", ex.border)}>
          <Marker n={ex.id} />
          <Label className={ex.muted}>{ex.category}</Label>
        </div>

        {/* preview */}
        <div className={cn("relative overflow-hidden", L.h)}>
          <div className="h-full w-full origin-center transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <Preview />
          </div>
          <div className={cn("pointer-events-none absolute inset-0 hatch opacity-0 transition-opacity duration-500 group-hover:opacity-[0.06]")} />
          <div
            className={cn(
              "pointer-events-none absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45 group-hover:scale-110",
              dark ? "bg-ivory text-ink" : "bg-ink text-ivory",
            )}
          >
            <Arrow dir="up-right" className="text-lg" />
          </div>
        </div>

        {/* copy */}
        <div className={cn("grid gap-4 border-t p-5 sm:grid-cols-[1fr_auto] sm:items-end", ex.border)}>
          <div>
            <h3 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.9] tracking-[-0.01em]">
              <span className={cn("mr-3 font-mono text-[11px] align-top tracking-widest", ex.muted)}>{ex.id}</span>
              {ex.title}
            </h3>
            <p className={cn("mt-3 max-w-md text-[14.5px] leading-snug", ex.muted)}>{ex.blurb}</p>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors duration-300",
              ex.border,
              dark ? "group-hover:bg-ivory group-hover:text-ink" : "group-hover:bg-ink group-hover:text-ivory",
            )}
          >
            Explore exhibit <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </Reveal>
  );
}

export default function Explore() {
  const { go } = useNav();
  const [open, setOpen] = useState<string | null>(() => {
    try {
      const v = sessionStorage.getItem("cs.open");
      return v && EXHIBITS.some((e) => e.id === v) ? v : null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.removeItem("cs.open");
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <div className="pt-[68px]">
      {/* heading */}
      <section className="relative mx-auto max-w-[1480px] px-5 pb-16 pt-14 md:px-10 md:pt-20">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 flex items-center justify-between border-t border-ink pt-4">
            <Label>01 — THE EXHIBITION</Label>
            <Label className="text-stone">5 EXHIBITS · ENTER FREELY</Label>
          </div>
          <h1 className="col-span-12 mt-6 font-serif text-[clamp(3.4rem,13vw,13rem)] leading-[0.82] tracking-[-0.03em] lg:col-span-9">
            <Mask>Five rooms</Mask>
            <Mask delay={120}>
              <span className="italic text-cobalt">of quiet</span>
            </Mask>
            <Mask delay={240}>persuasion.</Mask>
          </h1>
          <Reveal delay={400} className="col-span-12 self-end lg:col-span-3">
            <p className="text-[16px] leading-relaxed text-ink/75">
              Each exhibit isolates a single technique and lets you feel it work. Click in, play with the simulation, then flip the switch to see the honest version.
            </p>
            <div className="mt-6 flex items-center gap-3 font-mono text-[10.5px] tracking-[0.14em] text-stone">
              <span className="spin-slow inline-block">✱</span> SCROLL TO WALK THE GALLERY
            </div>
          </Reveal>
        </div>
      </section>

      <div className="border-y border-ink bg-ink py-3 text-ivory">
        <Ticker items={["001 FALSE DEADLINE", "002 TINY EXIT", "003 GUILT BUTTON", "004 ENDLESS EXIT", "005 HIDDEN COST"]} />
      </div>

      {/* gallery */}
      <section className="relative mx-auto max-w-[1480px] px-5 py-20 md:px-10 md:py-28">
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-ink/10 lg:block" />
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12 lg:items-start">
          {EXHIBITS.slice(0, 5).map((ex, i) => (
            <ExhibitCard key={ex.id} ex={ex} delay={i % 2 ? 120 : 0} onOpen={() => setOpen(ex.id)} />
          ))}

          {/* tail block */}
          <Reveal className="lg:col-span-4 lg:mt-24">
            <div className="relative border border-ink p-6">
              <Label className="text-stone">EXIT THROUGH THE GIFT SHOP</Label>
              <p className="mt-4 font-serif text-4xl leading-[0.95]">
                Seen the techniques? <em className="text-coral">Now test your eye.</em>
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Btn variant="ink" onClick={() => go("/experiments")}>
                  Take the test
                </Btn>
                <Btn variant="outline" onClick={() => go("/lab")}>
                  Redesign lab
                </Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {open && <ExhibitDetail id={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </div>
  );
}
