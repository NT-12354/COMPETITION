import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ hooks */

export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown] as const;
}

export function useTick(ms: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return n;
}

export function useCountUp(target: number, duration = 1100, start = true) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const from = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      setV(from + (target - from) * e);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return v;
}

/* ------------------------------------------------------------ scroll reveal */

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
}) {
  const [ref, shown] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${y}px)`,
        transition: `opacity .9s ${delay}ms cubic-bezier(.2,.7,.2,1), transform .9s ${delay}ms cubic-bezier(.2,.7,.2,1)`,
      }}
    >
      {children}
    </Tag>
  );
}

/** Line-mask reveal: text slides up from behind an overflow clip. */
export function Mask({
  children,
  delay = 0,
  className,
  innerClassName,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  innerClassName?: string;
}) {
  const [ref, shown] = useInView<HTMLSpanElement>(0.2);
  return (
    <span ref={ref} className={cn("block overflow-hidden pb-[0.08em] -mb-[0.08em]", className)}>
      <span
        className={cn("block will-change-transform", innerClassName)}
        style={{
          transform: shown ? "translateY(0)" : "translateY(108%)",
          transition: `transform 1s ${delay}ms cubic-bezier(.2,.8,.2,1)`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

/* ----------------------------------------------------------------- bits */

export function Arrow({ className, dir = "right" }: { className?: string; dir?: "right" | "up-right" | "left" | "down" }) {
  const rot = { right: 0, "up-right": -45, left: 180, down: 90 }[dir];
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn("h-[1em] w-[1em] shrink-0", className)}
      style={{ transform: `rotate(${rot}deg)` }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("font-mono text-[10.5px] uppercase tracking-[0.14em] leading-none", className)}>{children}</span>
  );
}

const BTN: Record<string, string> = {
  ink: "bg-ink text-ivory hover:bg-cobalt cut",
  lime: "bg-lime text-ink hover:bg-ink hover:text-lime cut",
  coral: "bg-coral text-ink hover:bg-ink hover:text-coral cut",
  ivory: "bg-ivory text-ink hover:bg-lime cut",
  cobalt: "bg-cobalt text-ivory hover:bg-ink cut",
  outline: "border border-ink text-ink hover:bg-ink hover:text-ivory",
  outlineLight: "border border-ivory/50 text-ivory hover:bg-ivory hover:text-ink",
};

export function Btn({
  children,
  variant = "ink",
  onClick,
  className,
  arrow = true,
  size = "md",
  disabled,
  type = "button",
  cursor,
}: {
  children: ReactNode;
  variant?: keyof typeof BTN;
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit";
  cursor?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const move = useCallback((e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }, []);
  const leave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "";
  }, []);
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={leave}
      data-cursor={cursor}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 font-mono uppercase tracking-[0.1em] transition-[transform,background-color,color,opacity] duration-300 ease-out select-none disabled:opacity-35 disabled:pointer-events-none",
        size === "sm" && "px-4 py-2.5 text-[10.5px]",
        size === "md" && "px-6 py-3.5 text-[11.5px]",
        size === "lg" && "px-8 py-5 text-[13px]",
        BTN[variant],
        className,
      )}
    >
      <span className="relative">{children}</span>
      {arrow && <Arrow className="transition-transform duration-300 group-hover:translate-x-1.5" />}
    </button>
  );
}

export function Marker({ n, className }: { n: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em]", className)}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      EXHIBIT {n}
    </span>
  );
}

/* -------------------------------------------------------------- cursor */

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let raf = 0;
    const loop = () => {
      pos.x += (pos.tx - pos.x) * 0.2;
      pos.y += (pos.ty - pos.y) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const move = (e: globalThis.MouseEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const c = t?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(c?.dataset.cursor || null);
      setHover(!!t?.closest?.("a,button,[role=button],input,label"));
    };
    const out = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", out);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", out);
    };
  }, []);

  if (!enabled) return null;
  const big = !!label;
  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .3s" }}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-mono text-[9.5px] uppercase tracking-[0.12em] transition-all duration-300 ease-out",
          big ? "h-20 w-20 bg-lime text-ink" : hover ? "h-12 w-12 border border-white" : "h-6 w-6 border border-white",
        )}
        style={{ mixBlendMode: big ? "normal" : "difference" }}
      >
        {big && <span className="px-1 text-center leading-tight">{label}</span>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- misc */

export function Ticker({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="marquee-track flex">
        {row.concat(row).map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 font-mono text-[11px] uppercase tracking-[0.18em]">{t}</span>
            <span className="text-coral">✱</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function SectionHead({
  n,
  kicker,
  title,
  children,
  light,
}: {
  n: string;
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-6">
      <Reveal className="col-span-12 lg:col-span-3">
        <div className={cn("flex items-center gap-3 border-t pt-4", light ? "border-ivory/30" : "border-ink")}>
          <Label>{n}</Label>
          <Label className={light ? "text-ivory/60" : "text-stone"}>{kicker}</Label>
        </div>
      </Reveal>
      <div className="col-span-12 lg:col-span-9">
        <h2 className="font-serif text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.92] tracking-[-0.02em]">{title}</h2>
        {children && <div className="mt-6 max-w-xl text-[17px] leading-relaxed opacity-80">{children}</div>}
      </div>
    </div>
  );
}
