import { CATEGORIES } from "../data/categories";
import { Btn, Label, Mask, Reveal, SectionHead } from "../components/ui";
import { useNav } from "../lib/nav";

const RULES = [
  ["Equal weight", "Accept and decline share size, colour, position and click cost."],
  ["Honest clocks", "A deadline names its date and survives a refresh."],
  ["Total price first", "The all-in cost is visible before commitment, not after."],
  ["Neutral words", "Decline buttons describe an action. They never judge the person."],
  ["Off by default", "Nothing is ticked on your behalf."],
  ["Mirror the exit", "If joining took one click, leaving takes one click."],
];

const SOURCES = [
  ["deceptive.design", "Harry Brignull — coined “dark patterns” in 2010 and maintains the reference catalogue.", "https://www.deceptive.design"],
  ["European Commission, 2022", "Behavioural study on unfair commercial practices in the digital environment: dark patterns and manipulative personalisation.", "https://commission.europa.eu/"],
  ["US FTC, 2022", "“Bringing Dark Patterns to Light” — staff report on deceptive design in digital commerce.", "https://www.ftc.gov/"],
];

export default function About() {
  const { go } = useNav();
  return (
    <div className="pt-[68px]">
      <section className="mx-auto max-w-[1480px] px-5 pb-20 pt-14 md:px-10 md:pt-20">
        <div className="flex items-center justify-between border-t border-ink pt-4">
          <Label>05 — ABOUT THE EXHIBITION</Label>
          <Label className="text-stone">A MUSEUM THAT LIVES IN YOUR BROWSER</Label>
        </div>
        <h1 className="mt-8 font-serif text-[clamp(3rem,9.5vw,10rem)] leading-[0.86] tracking-[-0.03em]">
          <Mask>Design is never</Mask>
          <Mask delay={110}>
            <span className="italic text-cobalt">neutral.</span> It's an
          </Mask>
          <Mask delay={220}>
            argument <span className="bg-lime px-[0.1em]">in pixels.</span>
          </Mask>
        </h1>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 lg:col-start-2">
            <p className="text-[19px] leading-relaxed">
              CHOICE//SHIFT is an interactive exhibition about the interfaces that quietly steer us — the countdowns, the guilt-laced buttons, the exits that hide.
            </p>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-ink/70">
              Dark patterns work because they're small and ordinary. This museum makes them large and strange, so you can feel them, name them and — in the Redesign Lab — rebuild them into something honest. Everything here is a simulation with fictional brands. Nothing collects your data; your progress lives in your browser's local storage.
            </p>
          </Reveal>
        </div>
      </section>

      {/* glossary */}
      <section className="bg-ink py-24 text-ivory">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <SectionHead n="A" kicker="GLOSSARY OF PATTERNS" title={<>Eight ways to be <em className="text-coral">gently steered.</em></>} light />
          <div className="mt-14 grid border-t border-ivory/25 md:grid-cols-2">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.key} delay={(i % 2) * 100} className="grid grid-cols-[44px_1fr] gap-3 border-b border-ivory/25 p-6 md:odd:border-r">
                <Label className="text-lime">{String(i + 1).padStart(2, "0")}</Label>
                <div>
                  <div className="font-serif text-4xl leading-none">{c.label}</div>
                  <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-ivory/65">{c.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* rules */}
      <section className="mx-auto max-w-[1480px] px-5 py-24 md:px-10">
        <SectionHead n="B" kicker="THE HONEST-INTERFACE CHECKLIST" title={<>Six rules for <span className="italic text-cobalt">designing with consent.</span></>} />
        <div className="mt-14 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {RULES.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 90} className="group bg-ivory p-7 transition-colors duration-500 hover:bg-lime">
              <Label className="text-stone group-hover:text-ink">RULE {String(i + 1).padStart(2, "0")}</Label>
              <div className="mt-10 font-serif text-4xl leading-none">{t}</div>
              <p className="mt-3 text-[14.5px] leading-snug text-ink/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* sources */}
      <section className="mx-auto max-w-[1480px] px-5 pb-24 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="border-t border-ink pt-4">
              <Label>C — FURTHER READING</Label>
            </div>
          </div>
          <ul className="lg:col-span-9">
            {SOURCES.map(([t, d, href]) => (
              <li key={t}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-ink py-6 transition-all hover:pl-4 hover:text-cobalt"
                >
                  <div>
                    <div className="font-serif text-4xl leading-none">{t}</div>
                    <p className="mt-2 max-w-xl text-[14.5px] text-ink/65">{d}</p>
                  </div>
                  <span className="font-mono text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="mt-16 flex flex-wrap gap-3">
          <Btn variant="ink" onClick={() => go("/explore")}>
            ENTER THE EXHIBITION
          </Btn>
          <Btn variant="outline" onClick={() => go("/lab")} arrow={false}>
            OPEN THE REDESIGN LAB
          </Btn>
        </Reveal>
      </section>
    </div>
  );
}
