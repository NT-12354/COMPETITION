import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNav, type Path } from "../lib/nav";
import { useStore } from "../lib/store";
import { Btn, Label } from "./ui";
import { cn } from "../utils/cn";

const ITEMS: { label: string; to: Path }[] = [
  { label: "EXPLORE", to: "/explore" },
  { label: "EXPERIMENTS", to: "/experiments" },
  { label: "REDESIGN LAB", to: "/lab" },
  { label: "ABOUT", to: "/about" },
];

export function Nav() {
  const { path, go } = useNav();
  const { attempts } = useStore();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<Path | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [ind, setInd] = useState({ left: 0, width: 0, show: false });

  const target = hovered ?? (ITEMS.some((i) => i.to === path) ? path : null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = target ? refs.current[target] : null;
      if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth, show: true });
      else setInd((s) => ({ ...s, show: false }));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const nav = (to: Path) => {
    setOpen(false);
    go(to);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
          scrolled ? "border-ink/15 bg-ivory/85 backdrop-blur-md" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1480px] items-center justify-between px-5 md:px-10">
          <button onClick={() => nav("/")} className="group flex items-baseline gap-0.5 font-sans text-[15px] font-bold tracking-[0.02em]" data-cursor="HOME">
            <span>CHOICE</span>
            <span className="inline-block text-coral transition-transform duration-300 group-hover:skew-x-[-18deg]">//</span>
            <span>SHIFT</span>
          </button>

          <nav className="relative hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            <span
              className="absolute -bottom-[1px] h-[3px] bg-ink transition-all duration-500 ease-[cubic-bezier(.7,0,.2,1)]"
              style={{ left: ind.left, width: ind.width, opacity: ind.show ? 1 : 0 }}
            />
            <span
              className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-coral transition-all duration-500 ease-[cubic-bezier(.7,0,.2,1)]"
              style={{ left: ind.left + 2, opacity: ind.show ? 1 : 0 }}
            />
            {ITEMS.map((it) => (
              <button
                key={it.to}
                ref={(el) => {
                  refs.current[it.to] = el;
                }}
                onMouseEnter={() => setHovered(it.to)}
                onClick={() => nav(it.to)}
                className={cn(
                  "px-5 py-6 font-mono text-[11px] tracking-[0.14em] transition-colors",
                  path === it.to ? "text-ink" : "text-ink/70 hover:text-ink",
                )}
              >
                <span className={cn("transition-transform duration-300 inline-block", target === it.to && "translate-x-2")}>
                  {it.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => nav("/profile")}
              className={cn(
                "hidden items-center gap-2 border px-3 py-2 font-mono text-[10.5px] tracking-[0.12em] transition-colors md:flex",
                path === "/profile" ? "border-ink bg-ink text-ivory" : "border-ink/30 hover:border-ink",
              )}
              data-cursor="PROFILE"
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", attempts.length ? "bg-cobalt" : "bg-stone")} />
              PROFILE · {String(attempts.length).padStart(2, "0")}
            </button>
            <span className="hidden sm:block">
              <Btn variant="lime" size="sm" onClick={() => nav("/explore")}>
                START EXPLORING
              </Btn>
            </span>
            <button
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className={cn("h-px w-6 bg-ink transition-transform duration-300", open && "translate-y-[3.5px] rotate-45")} />
              <span className={cn("h-px w-6 bg-ink transition-transform duration-300", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink text-ivory transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] lg:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <div className="flex flex-col">
            {[...ITEMS, { label: "AWARENESS PROFILE", to: "/profile" as Path }].map((it, i) => (
              <button
                key={it.to}
                onClick={() => nav(it.to)}
                className="flex items-baseline gap-4 border-b border-ivory/15 py-4 text-left"
              >
                <Label className="text-lime">{String(i + 1).padStart(2, "0")}</Label>
                <span className={cn("font-serif text-[2.6rem] leading-none", path === it.to && "italic text-lime")}>{it.label}</span>
              </button>
            ))}
          </div>
          <Btn variant="lime" onClick={() => nav("/explore")}>
            START EXPLORING
          </Btn>
        </div>
      </div>
    </>
  );
}
