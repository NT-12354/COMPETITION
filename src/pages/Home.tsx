import { useRef, useState, type MouseEvent } from "react";
import { useNav, type Path } from "../lib/nav";
import { Arrow, Btn, Label, Mask, Reveal, SectionHead, Ticker, useCountUp, useInView } from "../components/ui";
import { CookieSim } from "../components/CookieSim";
import { PREVIEWS } from "../components/ExhibitPreviews";
import { ExhibitDetail } from "../components/ExhibitDetail";
import { EXHIBIT_BY_ID } from "../data/exhibits";
import { cn } from "../utils/cn";

function RotatingBadge() {
  return (
    <div className="relative h-28 w-28">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-ink font-mono" fontSize="9.5" letterSpacing="3.2">
          <textPath href="#circ">SCROLL • QUESTION EVERYTHING • NOTICE THE NUDGE •</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Arrow dir="down" className="text-2xl text-coral" />
      </div>
    </div>
  );
}

function Hero({ onExhibit }: { onExhibit: () => void }) {
  const { go } = useNav();
  const ref = useRef<HTMLElement>(null);
  const vLine = useRef<HTMLDivElement>(null);
  const hLine = useRef<HTMLDivElement>(null);
  const coords = useRef<HTMLSpanElement>(null);
  const blob = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (vLine.current) vLine.current.style.transform = `translateX(${x}px)`;
    if (hLine.current) hLine.current.style.transform = `translateY(${y}px)`;
    if (coords.current) coords.current.textContent = `X ${String(Math.round(x)).padStart(4, "0")}  Y ${String(Math.round(y)).padStart(4, "0")}`;
    if (blob.current) blob.current.style.transform = `translate(${x * 0.04}px, ${y * 0.04}px)`;
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative overflow-hidden pt-[68px]">
      {/* decorative grid + cursor-responsive crosshair */}
      <div className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1480px] grid-cols-4 px-5 md:grid-cols-12 md:px-10">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={cn("border-l border-ink/[0.07]", i > 3 && "hidden md:block", i === 11 && "border-r")} />
        ))}
      </div>
      <div ref={vLine} className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-ink/20 transition-transform duration-100 ease-out lg:block" />
      <div ref={hLine} className="pointer-events-none absolute inset-x-0 top-0 hidden h-px bg-ink/20 transition-transform duration-100 ease-out lg:block" />
      <div className="scan-line pointer-events-none absolute inset-y-0 left-0 w-px bg-coral/70">
        <span className="absolute top-24 -left-1 h-2 w-2 bg-coral" />
      </div>
      <div ref={blob} className="pointer-events-none absolute -right-24 top-24 hidden h-[460px] w-[460px] rounded-full bg-lime/60 blur-3xl transition-transform duration-500 lg:block" />

      <div className="relative mx-auto grid max-w-[1480px] grid-cols-12 gap-x-8 gap-y-14 px-5 pb-28 pt-12 md:px-10 md:pt-16 lg:min-h-[calc(100vh-68px)]">
        {/* left */}
        <div className="col-span-12 flex flex-col lg:col-span-7">
          <Reveal className="flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-ink" />
            <Label>AN INTERACTIVE EXHIBITION ON DIGITAL INFLUENCE</Label>
          </Reveal>

          <h1
            className="mt-8 font-serif uppercase leading-[0.84] tracking-[-0.03em]"
            style={{ fontSize: "clamp(3.3rem, 8.2vw + 0.4rem, 9rem)" }}
          >
            <Mask>
              <span className="inline-flex items-center gap-[0.12em]">
                <span className="mr-[0.1em] inline-block -translate-y-[0.25em] border border-ink px-[0.35em] py-[0.18em] font-mono text-[0.16em] normal-case tracking-[0.16em]">THE</span>
                Interface
              </span>
            </Mask>
            <Mask delay={110}>
              <span className="flex items-center gap-4 py-[0.12em] font-mono text-[0.15em] tracking-[0.2em]">
                IS
                <span className="h-px flex-1 bg-ink" />
                <span className="text-stone">(000 / INTRO)</span>
              </span>
            </Mask>
            <Mask delay={220} className="pb-[0.2em] -mb-[0.2em]">
              <span className="italic normal-case text-cobalt">Influencing</span>
            </Mask>
            <Mask delay={330}>
              <span className="inline-flex items-baseline gap-4">
                <span className="relative inline-block bg-lime px-[0.12em] pb-[0.02em]">
                  You<span className="text-coral">.</span>
                </span>
                <span className="hidden -translate-y-[0.1em] font-mono text-[0.12em] normal-case tracking-[0.14em] text-stone sm:inline">( YES, YOU. )</span>
              </span>
            </Mask>
          </h1>

          <Reveal delay={500} className="mt-10 max-w-[34rem]">
            <p className="text-[18px] leading-relaxed text-ink/80">
              Every button, every color, every choice. Discover the hidden psychology behind the interfaces you use every day.
            </p>
          </Reveal>

          <Reveal delay={620} className="mt-9 flex flex-wrap gap-3">
            <Btn variant="ink" size="lg" onClick={() => go("/explore")}>
              ENTER THE EXHIBITION
            </Btn>
            <Btn variant="outline" size="lg" onClick={() => go("/experiments")} arrow={false}>
              TAKE THE 90-SECOND TEST
            </Btn>
          </Reveal>

          <div className="mt-auto hidden items-end gap-6 pt-14 lg:flex">
            <RotatingBadge />
            <div className="pb-3 font-mono text-[10.5px] leading-relaxed tracking-[0.12em] text-stone">
              <span ref={coords}>X 0000 Y 0000</span>
              <br />
              CURSOR TELEMETRY · LOCAL ONLY
            </div>
          </div>
        </div>

        {/* right */}
        <Reveal delay={350} y={50} className="col-span-12 lg:col-span-5 lg:pt-6">
          <CookieSim onExhibit={onExhibit} />
        </Reveal>
      </div>
    </section>
  );
}

function Stat() {
  const [ref, shown] = useInView<HTMLDivElement>(0.3);
  const n = useCountUp(97, 1600, shown);
  return (
    <div ref={ref} className="font-serif text-[clamp(8rem,28vw,26rem)] leading-[0.75] tracking-[-0.05em]">
      {Math.round(n)}
      <span className="text-coral">%</span>
    </div>
  );
}

const STEPS: { n: string; t: string; d: string; to: Path; bg: string; fg: string }[] = [
  { n: "01", t: "Observe", d: "Walk five exhibits. Feel urgency, guilt and friction work on you — then switch them off.", to: "/explore", bg: "hover:bg-lime", fg: "" },
  { n: "02", t: "Detect", d: "Inspect fictional websites. Flag every manipulative element. See what you missed.", to: "/experiments", bg: "hover:bg-coral", fg: "" },
  { n: "03", t: "Redesign", d: "Take the controls. Rebuild a manipulative interface into an honest one, live.", to: "/lab", bg: "hover:bg-cobalt hover:text-ivory", fg: "" },
];

export default function Home() {
  const { go } = useNav();
  const [open, setOpen] = useState<string | null>(null);

  const feature = ["001", "003", "005"] as const;
  const heights = ["h-[300px] lg:h-[400px]", "h-[300px] lg:h-[340px]", "h-[300px] lg:h-[440px]"];
  const offsets = ["", "lg:mt-20", "lg:mt-6"];

  return (
    <div>
      <Hero onExhibit={() => setOpen("002")} />

      <div className="border-y border-ink bg-ink py-3.5 text-ivory">
        <Ticker items={["FALSE URGENCY", "CONFIRMSHAMING", "VISUAL INTERFERENCE", "HIDDEN COSTS", "OBSTRUCTION", "STAGED SOCIAL PROOF", "SNEAKING", "FAKE SCARCITY"]} />
      </div>

      {/* statement */}
      <section className="mx-auto max-w-[1480px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-12 items-end gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <Label className="text-stone">01 — THE PROBLEM IS ORDINARY</Label>
            </Reveal>
            <Stat />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <p className="font-serif text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.02]">
                of the popular websites and apps in a 2022 European Commission study used at least one <em className="text-cobalt">dark pattern.</em>
              </p>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/70">
                They rarely look sinister. They look like a bright button, a ticking clock, a friendly sentence. That's exactly why they work — and why they can be learned, noticed and redesigned.
              </p>
              <div className="mt-6 inline-flex items-center gap-3 border-t border-ink pt-3">
                <Label className="text-stone">SOURCE: EUROPEAN COMMISSION, DARK PATTERNS STUDY, 2022</Label>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* featured exhibits */}
      <section className="bg-ink py-24 text-ivory md:py-32">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <SectionHead n="02" kicker="FROM THE COLLECTION" title={<>Three rooms to <em className="text-lime">start with.</em></>} light>
            Each exhibit is a live simulation. Poke it, break it, then flip it to the honest version.
          </SectionHead>
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
            {feature.map((id, i) => {
              const ex = EXHIBIT_BY_ID[id];
              const P = PREVIEWS[id];
              return (
                <Reveal key={id} delay={i * 120} className={offsets[i]}>
                  <button
                    onClick={() => setOpen(id)}
                    data-cursor="OPEN"
                    className={cn("group block w-full text-left transition-transform duration-500 hover:-translate-y-2", ex.bg, ex.fg)}
                  >
                    <div className={cn("flex items-center justify-between border-b px-4 py-2.5", ex.border)}>
                      <Label>{ex.id}</Label>
                      <Label className={ex.muted}>{ex.category}</Label>
                    </div>
                    <div className={cn("overflow-hidden", heights[i])}>
                      <div className="h-full transition-transform duration-700 group-hover:scale-105">
                        <P />
                      </div>
                    </div>
                    <div className={cn("flex items-end justify-between gap-3 border-t p-4", ex.border)}>
                      <div className="font-serif text-3xl leading-none">{ex.title}</div>
                      <Arrow dir="up-right" className="text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-14 flex justify-end">
            <Btn variant="lime" onClick={() => go("/explore")}>
              SEE ALL 5 EXHIBITS
            </Btn>
          </Reveal>
        </div>
      </section>

      {/* method */}
      <section className="mx-auto max-w-[1480px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead n="03" kicker="HOW THE MUSEUM WORKS" title={<>Observe. Detect. <span className="italic text-coral">Redesign.</span></>} />
        <div className="mt-16 grid border-t border-ink md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <button
                onClick={() => go(s.to)}
                data-cursor="GO"
                className={cn("group flex h-full min-h-[320px] w-full flex-col justify-between border-b border-ink p-6 text-left transition-colors duration-500 md:border-b-0 md:border-r md:last:border-r-0", s.bg)}
              >
                <div className="flex items-center justify-between">
                  <Label>{s.n}</Label>
                  <Arrow dir="up-right" className="text-xl transition-transform duration-300 group-hover:rotate-45" />
                </div>
                <div>
                  <div className="font-serif text-[clamp(3rem,5vw,4.6rem)] leading-[0.9]">{s.t}</div>
                  <p className="mt-4 max-w-xs text-[15px] leading-snug opacity-75">{s.d}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 md:px-10">
        <Reveal className="relative mx-auto max-w-[1480px] overflow-hidden bg-lime p-8 md:p-16">
          <div className="grain absolute inset-0" />
          <div className="relative grid items-end gap-10 lg:grid-cols-12">
            <h2 className="font-serif text-[clamp(3rem,8vw,8rem)] leading-[0.86] tracking-[-0.025em] lg:col-span-8">
              You've been <em className="text-cobalt">nudged</em> three times since you got here.
            </h2>
            <div className="lg:col-span-4">
              <p className="text-[16px] leading-relaxed">Ready to find out how many you'd catch? It takes about 90 seconds and nobody is keeping score but you.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Btn variant="ink" onClick={() => go("/experiments")}>
                  START THE TEST
                </Btn>
                <Btn variant="outline" onClick={() => go("/about")} arrow={false}>
                  WHY THIS EXISTS
                </Btn>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {open && <ExhibitDetail id={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </div>
  );
}
