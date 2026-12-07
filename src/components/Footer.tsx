import { useNav, type Path } from "../lib/nav";
import { Label } from "./ui";

const LINKS: { label: string; to: Path }[] = [
  { label: "Explore", to: "/explore" },
  { label: "Experiments", to: "/experiments" },
  { label: "Redesign Lab", to: "/lab" },
  { label: "About", to: "/about" },
  { label: "Awareness Profile", to: "/profile" },
];

export function Footer() {
  const { go } = useNav();
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[1480px] px-5 pb-8 pt-20 md:px-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5">
            <Label className="text-lime">CLOSING THE EXHIBITION</Label>
            <p className="mt-5 max-w-sm font-serif text-3xl leading-tight">
              Good design helps you decide. <em className="text-coral">Bad design decides for you.</em>
            </p>
          </div>
          <div className="col-span-6 md:col-span-3 md:col-start-8">
            <Label className="text-ivory/50">NAVIGATE</Label>
            <ul className="mt-5 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <button onClick={() => go(l.to)} className="group flex items-center gap-2 text-[15px] hover:text-lime">
                    <span className="inline-block h-px w-0 bg-lime transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <Label className="text-ivory/50">FINE PRINT</Label>
            <p className="mt-5 text-[13px] leading-relaxed text-ivory/70">
              All brands and interfaces are fictional. Nothing here collects data. Progress is saved on your device only.
            </p>
          </div>
        </div>
        <div className="mt-16 select-none font-serif text-[clamp(2.6rem,12vw,13rem)] leading-[0.8] tracking-[-0.03em]">
          CHOICE<span className="italic text-coral">//</span>SHIFT
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/20 pt-5">
          <Label className="text-ivory/50">© 2026 CHOICE//SHIFT — AN EDUCATIONAL EXHIBITION</Label>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="font-mono text-[10.5px] tracking-[0.14em] hover:text-lime">
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
