import { useEffect, useRef, useState, type ReactNode } from "react";
import { Label } from "./ui";
import { cn } from "../utils/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------ shared bits */

function Frame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden border border-ink/80 bg-[#FBF9F4] text-ink shadow-[8px_8px_0_0_rgba(23,23,23,0.9)]", className)}>
      <div className="flex items-center gap-3 border-b border-ink/80 bg-ivory px-3 py-2">
        <div className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-coral" />
          <i className="h-2.5 w-2.5 rounded-full bg-lime" />
          <i className="h-2.5 w-2.5 rounded-full bg-cobalt" />
        </div>
        <div className="flex-1 truncate border border-ink/20 bg-white/60 px-2 py-0.5 font-mono text-[10px] text-stone">{url}</div>
      </div>
      {children}
    </div>
  );
}

export function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.12em]"
    >
      <span className={cn("relative h-5 w-9 border border-current transition-colors", on ? "bg-ink text-lime" : "bg-transparent")}>
        <span className={cn("absolute top-0.5 h-3 w-3 bg-current transition-all duration-300", on ? "left-[18px]" : "left-0.5")} />
      </span>
      {label}
    </button>
  );
}

function Inspector({ children, show }: { children: ReactNode; show: boolean }) {
  return (
    <div className={cn("grid transition-all duration-500", show ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0")}>
      <div className="overflow-hidden">
        <div className="border border-lime/60 bg-ink p-4 font-mono text-[11px] leading-relaxed text-lime">{children}</div>
      </div>
    </div>
  );
}

const ProductArt = ({ className }: { className?: string }) => (
  <div className={cn("relative overflow-hidden bg-cobalt", className)}>
    <div className="absolute -left-6 top-6 h-40 w-40 rounded-full bg-coral" />
    <div className="absolute bottom-0 right-0 h-28 w-28 bg-lime" style={{ clipPath: "polygon(100% 0,100% 100%,0 100%)" }} />
    <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 border-[10px] border-ivory rounded-full" />
  </div>
);

/* ----------------------------------------------------------------- 001 */

export function DemoDeadline() {
  const FULL = 600;
  const [secs, setSecs] = useState(18);
  const [resets, setResets] = useState(0);
  const [stock, setStock] = useState(2);
  const [reveal, setReveal] = useState(false);
  const [bought, setBought] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setSecs((s) => (s <= 0 ? FULL : s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const lastRef = useRef(18);
  useEffect(() => {
    if (secs === FULL && lastRef.current === 0) {
      setResets((r) => r + 1);
      setStock(2);
    }
    if (secs % 7 === 0 && secs !== 0) setStock((s) => (s > 1 ? s - 1 : 2));
    lastRef.current = secs;
  }, [secs]);

  const expired = secs === 0;
  return (
    <div>
      <Frame url="shop.lumiere-audio.example/aurora-one">
        <div className="grid sm:grid-cols-2">
          <ProductArt className="min-h-[220px]" />
          <div className="p-5">
            <Label className="text-stone">AURORA ONE · WIRELESS</Label>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-serif text-5xl leading-none">$129</span>
              <span className="text-stone line-through">$259</span>
            </div>
            <div className={cn("mt-4 border-2 border-ink p-3 transition-colors", expired ? "bg-coral" : secs < 10 ? "bg-coral/30" : "bg-lime")}>
              <Label>{expired ? "OFFER EXPIRED…" : "FLASH PRICE ENDS IN"}</Label>
              <div className="mt-1 font-mono text-4xl font-bold tabular-nums leading-none">
                {pad(Math.floor(secs / 60))}:{pad(secs % 60)}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[13px] font-medium text-coral">
              <span className="blink inline-block h-2 w-2 rounded-full bg-coral" />
              Only {stock} left in stock — 31 people have this in their cart
            </div>
            <button
              onClick={() => setBought(true)}
              className="cut-sm mt-4 w-full bg-ink py-3.5 font-mono text-[12px] uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-cobalt"
            >
              {bought ? "Added — hurry!" : "Buy now before it's gone"}
            </button>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => setSecs(3)}
                className="border border-ink/30 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:border-ink hover:bg-ink hover:text-ivory"
              >
                ⏩ Skip to the end
              </button>
              <button
                onClick={() => {
                  setSecs(FULL);
                  setResets((r) => r + 1);
                  setStock(2);
                  setBought(false);
                }}
                className="border border-ink/30 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:border-ink hover:bg-ink hover:text-ivory"
              >
                ↻ Refresh the page
              </button>
            </div>
          </div>
        </div>
      </Frame>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-ink">
        <Switch on={reveal} onChange={setReveal} label="Reveal the trick" />
        <Label className="bg-ink px-2 py-1.5 text-lime">TIMER RESETS OBSERVED: {resets}</Label>
      </div>
      <Inspector show={reveal}>
        <div>// what the page actually does</div>
        <div>
          const deadline = <span className="text-coral">Date.now() + 10 * 60 * 1000</span>; <span className="text-ivory/50">// runs on every load</span>
        </div>
        <div>
          if (remaining {"<="} 0) <span className="text-coral">deadline = Date.now() + 600000</span>; <span className="text-ivory/50">// silent reset</span>
        </div>
        <div>stock = Math.max(2, stock) <span className="text-ivory/50">// never actually sells out</span></div>
      </Inspector>
    </div>
  );
}

/* ----------------------------------------------------------------- 002 */

export function DemoTinyExit() {
  const t0 = useRef(Date.now());
  const [state, setState] = useState<"idle" | "accepted" | "rejected" | "manage">("idle");
  const [elapsed, setElapsed] = useState(0);
  const [fair, setFair] = useState(false);
  const [hint, setHint] = useState(false);

  const choose = (s: "accepted" | "rejected" | "manage") => {
    setElapsed(Math.round((Date.now() - t0.current) / 100) / 10);
    setState(s);
  };
  const reset = () => {
    t0.current = Date.now();
    setState("idle");
    setHint(false);
  };

  return (
    <div>
      <Frame url="daily-gazette.example/article/12">
        <div className="relative min-h-[380px] bg-[#e9e4d8] p-5">
          <div className="space-y-2 opacity-50">
            <div className="h-6 w-2/3 bg-ink/30" />
            {[100, 92, 96, 70, 98, 88, 60].map((w, i) => (
              <div key={i} className="h-2 bg-ink/20" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="absolute inset-x-4 bottom-4 border border-ink bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            {state === "idle" ? (
              <div className="fade-in">
                <div className="font-serif text-2xl leading-none">We value your privacy</div>
                <p className="mt-2 text-[12.5px] leading-snug text-ink/70">
                  We and our 214 partners store and access information on your device to personalise ads and measure content.
                </p>
                {fair ? (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button onClick={() => choose("rejected")} className="border-2 border-cobalt bg-cobalt py-3 font-mono text-[11px] uppercase tracking-wider text-ivory">
                      Reject all
                    </button>
                    <button onClick={() => choose("accepted")} className="border-2 border-cobalt bg-cobalt py-3 font-mono text-[11px] uppercase tracking-wider text-ivory">
                      Accept all
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => choose("accepted")}
                      className="pulse-ring mt-4 w-full bg-cobalt py-4 font-mono text-[13px] font-bold uppercase tracking-wider text-ivory"
                    >
                      Accept all &amp; continue
                    </button>
                    <div className="mt-3 flex items-center justify-between">
                      <button onClick={() => choose("manage")} className="text-[11px] text-stone underline">
                        Manage options
                      </button>
                      <button
                        onClick={() => choose("rejected")}
                        className={cn(
                          "relative text-[7px] text-stone/70 underline transition-all",
                          hint && "rounded-full bg-lime px-3 py-1.5 text-[11px] text-ink no-underline ring-4 ring-lime/40",
                        )}
                      >
                        continue without accepting
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="fade-in">
                <Label className="text-stone">YOUR RESULT</Label>
                <div className="mt-2 font-serif text-3xl leading-none">
                  {state === "accepted" && "You accepted all 214."}
                  {state === "rejected" && (fair ? "Rejected — in one click." : `You found the exit in ${elapsed}s.`)}
                  {state === "manage" && "Welcome to 14 more toggles."}
                </div>
                <p className="mt-2 text-[13px] leading-snug text-ink/70">
                  {state === "accepted" && "One click, no reading. The design counts on that."}
                  {state === "rejected" && (fair ? "That's what equal choice looks like." : "The reject option was roughly 1/40th the size of accept. Many visitors never find it.")}
                  {state === "manage" && "Every one of them is pre-selected. Rejecting would take at least 4 more clicks."}
                </p>
                <button onClick={reset} className="mt-4 border border-ink px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider hover:bg-ink hover:text-ivory">
                  ↺ Try again
                </button>
              </div>
            )}
          </div>
        </div>
      </Frame>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-ivory">
        <Switch on={fair} onChange={(v) => { setFair(v); reset(); }} label="Show the fair version" />
        {!fair && state === "idle" && (
          <button onClick={() => setHint(true)} className="font-mono text-[10.5px] uppercase tracking-wider text-lime underline underline-offset-4">
            Can't find it? Show me
          </button>
        )}
      </div>
      <p className="mt-3 font-mono text-[10.5px] tracking-wider text-ivory/50">MISSION: DECLINE TRACKING, AS FAST AS YOU CAN.</p>
    </div>
  );
}

/* ----------------------------------------------------------------- 003 */

const SHAME = [
  "No thanks, I hate saving money",
  "No, I prefer paying full price",
  "No — I don't care about my health",
  "I'm fine being left behind",
];

export function DemoGuilt() {
  const [level, setLevel] = useState(0);
  const [shame, setShame] = useState(0);
  const [fair, setFair] = useState(false);
  const [result, setResult] = useState<null | "yes" | "no">(null);

  const mouth = `M 22 44 Q 36 ${56 - level * 8} 50 44`;
  return (
    <div>
      <Frame url="fitfuel.example/subscribe">
        <div className="relative flex min-h-[400px] items-center justify-center bg-coral/25 p-5">
          <div className="w-full max-w-[400px] border border-ink bg-white p-6 text-center shadow-[6px_6px_0_0_#171717]">
            {result ? (
              <div className="fade-in py-4">
                <div className="font-serif text-3xl leading-none">
                  {result === "yes" ? "Subscribed." : fair ? "No problem." : `Declined — after ${shame} guilt-trip${shame === 1 ? "" : "s"}.`}
                </div>
                <p className="mx-auto mt-3 max-w-xs text-[13px] text-ink/70">
                  {result === "no" && !fair
                    ? "Notice how the button changed every time you came near it. That's emotional pressure by design."
                    : result === "no"
                      ? "A neutral decline doesn't ask you to justify yourself."
                      : "Maybe you wanted it. Or maybe the guilt did the choosing."}
                </p>
                <button
                  onClick={() => {
                    setResult(null);
                    setLevel(0);
                    setShame(0);
                  }}
                  className="mt-5 border border-ink px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider hover:bg-ink hover:text-ivory"
                >
                  ↺ Again
                </button>
              </div>
            ) : (
              <>
                <svg viewBox="0 0 72 72" className="mx-auto h-20 w-20">
                  <circle cx="36" cy="36" r="32" fill={fair ? "#D9F36A" : level === 0 ? "#D9F36A" : "#FF755E"} stroke="#171717" strokeWidth="2" style={{ transition: "fill .4s" }} />
                  <circle cx="26" cy="29" r="3" fill="#171717" />
                  <circle cx="46" cy="29" r="3" fill="#171717" />
                  <path d={fair ? "M 22 44 Q 36 54 50 44" : mouth} fill="none" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" style={{ transition: "d .4s" }} />
                  {!fair && level >= 2 && <path d="M 52 36 Q 54 42 52 46" stroke="#565BFF" strokeWidth="3" fill="none" strokeLinecap="round" className="swap" />}
                </svg>
                <div className="mt-3 font-serif text-4xl leading-none">Get 50% off your first box</div>
                <p className="mt-2 text-[13px] text-ink/70">Weekly healthy meals, delivered. Cancel anytime.</p>
                <button
                  onClick={() => setResult("yes")}
                  className="cut-sm mt-5 w-full bg-ink py-3.5 font-mono text-[12px] uppercase tracking-wider text-ivory hover:bg-cobalt"
                >
                  Yes, I want to save
                </button>
                <button
                  onMouseEnter={() => {
                    if (!fair) {
                      setLevel((l) => Math.min(l + 1, SHAME.length - 1));
                      setShame((s) => s + 1);
                    }
                  }}
                  onClick={() => setResult("no")}
                  className={cn("mt-3 w-full py-2 text-[12.5px] underline underline-offset-2", fair ? "border border-ink text-ink no-underline" : "text-ink/60")}
                >
                  <span key={fair ? "f" : level} className="swap inline-block">
                    {fair ? "No thanks" : SHAME[level]}
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      </Frame>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-ink">
        <Switch on={fair} onChange={(v) => { setFair(v); setLevel(0); setShame(0); setResult(null); }} label="Neutral wording" />
        <div className="flex items-center gap-2">
          <Label>GUILT LEVEL</Label>
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-3 w-6 border border-ink transition-colors duration-300", !fair && i < Math.min(shame, 4) && "bg-ink")} />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 font-mono text-[10.5px] tracking-wider text-ink/60">HOVER THE DECLINE BUTTON. THEN ASK HOW IT MADE YOU FEEL.</p>
    </div>
  );
}

/* ----------------------------------------------------------------- 004 */

const STEPS = [
  { title: "Before you go…", body: "You'll lose 1,240 saved workouts and your 41-day streak." },
  { title: "How about 50% off for 3 months?", body: "A special offer, just for you. Valid for the next 10 minutes." },
  { title: "Tell us why you're leaving", body: "This survey is required to continue." },
  { title: "Would you like to pause instead?", body: "Pause for up to 12 months. No charges. (We'll keep your card on file.)" },
  { title: "Type CANCEL to confirm", body: "Please type the word exactly as shown." },
  { title: "Check your email", body: "We've sent a confirmation link. It expires in 10 minutes." },
];

export function DemoEndless() {
  const [step, setStep] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [outcome, setOutcome] = useState<null | "kept" | "left">(null);
  const [reason, setReason] = useState("");
  const [typed, setTyped] = useState("");
  const [fair, setFair] = useState(false);

  const click = () => setClicks((c) => c + 1);
  const next = () => {
    click();
    if (step === STEPS.length - 1) setOutcome("left");
    else setStep((s) => s + 1);
  };
  const keep = () => {
    click();
    setOutcome("kept");
  };
  const reset = () => {
    setStep(0);
    setClicks(0);
    setOutcome(null);
    setReason("");
    setTyped("");
  };
  const s = STEPS[step];
  const canNext = step === 2 ? !!reason : step === 4 ? typed === "CANCEL" : true;

  return (
    <div>
      <Frame url="pulsegym.example/account/membership">
        <div className="min-h-[400px] bg-[#FBF9F4] p-5 sm:p-7">
          {outcome ? (
            <div className="fade-in flex min-h-[340px] flex-col items-start justify-center">
              <Label className="text-stone">{outcome === "kept" ? "YOU STAYED" : "CANCELLED"}</Label>
              <div className="mt-2 font-serif text-5xl leading-[0.95]">
                {outcome === "kept" ? "That's the point." : `It took ${clicks} click${clicks === 1 ? "" : "s"}.`}
              </div>
              <p className="mt-3 max-w-sm text-[14px] text-ink/70">
                {outcome === "kept"
                  ? "Many people give up halfway. Every added screen is designed to produce exactly this."
                  : "Signing up took 1 click. Every screen between you and the exit was a decision made by the interface, not by you."}
              </p>
              <button onClick={reset} className="mt-5 border border-ink px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider hover:bg-ink hover:text-ivory">
                ↺ Start again
              </button>
            </div>
          ) : fair ? (
            <div className="fade-in">
              <Label className="text-stone">MEMBERSHIP</Label>
              <div className="mt-2 font-serif text-4xl leading-none">Cancel your membership?</div>
              <p className="mt-3 max-w-sm text-[14px] text-ink/70">Your plan stays active until 14 Mar. You can rejoin whenever you like.</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button onClick={keep} className="border-2 border-ink py-3.5 font-mono text-[11px] uppercase tracking-wider hover:bg-ink hover:text-ivory">
                  Keep my plan
                </button>
                <button onClick={() => { click(); setOutcome("left"); }} className="border-2 border-ink bg-ink py-3.5 font-mono text-[11px] uppercase tracking-wider text-ivory hover:bg-cobalt hover:border-cobalt">
                  Cancel membership
                </button>
              </div>
            </div>
          ) : (
            <div key={step} className="fade-in">
              <div className="flex items-center justify-between">
                <Label className="text-stone">
                  STEP {step + 1} OF {Math.min(STEPS.length + 1, 3 + step)}
                </Label>
                <Label className="text-stone">CLICKS · {clicks}</Label>
              </div>
              <div className="mt-2 h-1.5 w-full bg-ink/10">
                <div className="h-full bg-cobalt transition-all duration-700" style={{ width: `${((step + 1) / Math.min(STEPS.length + 1, 3 + step)) * 55}%` }} />
              </div>
              <div className="mt-6 font-serif text-4xl leading-[0.95]">{s.title}</div>
              <p className="mt-3 max-w-md text-[14px] text-ink/70">{s.body}</p>

              {step === 2 && (
                <div className="mt-4 space-y-1.5">
                  {["Too expensive", "Not using it", "Found an alternative", "Other"].map((r) => (
                    <label key={r} className="flex cursor-pointer items-center gap-3 border border-ink/20 px-3 py-2 text-[13px] hover:border-ink">
                      <input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} className="accent-cobalt" />
                      {r}
                    </label>
                  ))}
                </div>
              )}
              {step === 4 && (
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="CANCEL"
                  className="mt-4 w-full border-2 border-ink bg-white px-3 py-3 font-mono text-sm uppercase tracking-widest outline-none focus:border-cobalt"
                />
              )}

              <button onClick={keep} className="cut-sm mt-6 w-full bg-lime py-4 font-mono text-[13px] font-bold uppercase tracking-wider hover:bg-cobalt hover:text-ivory">
                {step === 1 ? "Claim 50% off" : step === 3 ? "Pause my plan" : "Keep my plan"}
              </button>
              <button
                onClick={next}
                disabled={!canNext}
                className={cn("mt-3 block text-[11px] underline", canNext ? "text-stone hover:text-ink" : "pointer-events-none text-stone/40")}
              >
                {step === STEPS.length - 1 ? "I've clicked the link — finish" : "No, continue cancelling"}
              </button>
            </div>
          )}
        </div>
      </Frame>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-ivory">
        <Switch on={fair} onChange={(v) => { setFair(v); reset(); }} label="Show the fair version" />
        <Label className="text-lime">SIGN-UP: 1 CLICK · YOU: {clicks}</Label>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- 005 */

function useCount(target: number, key: unknown) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const from = cur.current;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 700);
      cur.current = from + (target - from) * (1 - Math.pow(1 - p, 3));
      setV(cur.current);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, key]);
  return v;
}

export function DemoHiddenCost() {
  const PRICE = 65;
  const [qty, setQty] = useState(2);
  const [step, setStep] = useState(0);
  const [honest, setHonest] = useState(false);
  const [delivery, setDelivery] = useState("mobile");

  const base = PRICE * qty;
  const service = Math.round(base * 0.18 * 100) / 100;
  const facility = 6 * qty;
  const del = delivery === "mobile" ? 5.5 : 0;
  const order = 4.25;
  const fees = service + facility + del + order;
  const total = base + fees;
  const animated = useCount(step === 2 || honest ? total : base, step + (honest ? 1 : 0) + qty);
  const pct = Math.round((fees / base) * 100);

  return (
    <div>
      <Frame url="ticketwave.example/checkout">
        <div className="min-h-[400px] bg-[#FBF9F4] p-5 sm:p-7">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-stone">
            {["TICKETS", "DELIVERY", "PAYMENT"].map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                <span className={cn("border px-1.5 py-1", i === step ? "border-ink bg-ink text-ivory" : i < step ? "border-ink text-ink" : "border-ink/20")}>{i + 1}</span>
                <span className={i === step ? "text-ink" : ""}>{s}</span>
                {i < 2 && <span className="mx-1 h-px w-5 bg-ink/30" />}
              </span>
            ))}
          </div>

          <div key={step} className="fade-in mt-6">
            {step === 0 && (
              <>
                <div className="font-serif text-4xl leading-none">Nova Kline — Live</div>
                <p className="mt-1 text-[13px] text-stone">Fri 14 Mar · Arena Hall</p>
                <div className="mt-5 flex items-center justify-between border-y border-ink py-4">
                  <div>
                    <div className="font-serif text-5xl leading-none">${PRICE}</div>
                    <Label className="text-stone">{honest ? "PER TICKET · BEFORE FEES" : "PER TICKET"}</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <button aria-label="fewer" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-9 w-9 border border-ink text-lg hover:bg-ink hover:text-ivory">−</button>
                    <span className="w-6 text-center font-mono text-lg">{qty}</span>
                    <button aria-label="more" onClick={() => setQty((q) => Math.min(8, q + 1))} className="h-9 w-9 border border-ink text-lg hover:bg-ink hover:text-ivory">+</button>
                  </div>
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <div className="font-serif text-4xl leading-none">How would you like your tickets?</div>
                <div className="mt-5 space-y-2">
                  {[
                    ["mobile", "Mobile tickets", "Delivered instantly"],
                    ["print", "Print at home", "Free"],
                  ].map(([k, t, d]) => (
                    <label key={k} className={cn("flex cursor-pointer items-center justify-between border px-4 py-3 transition-colors", delivery === k ? "border-ink bg-lime/50" : "border-ink/20 hover:border-ink")}>
                      <span className="flex items-center gap-3">
                        <input type="radio" checked={delivery === k} onChange={() => setDelivery(k)} className="accent-ink" />
                        <span>
                          <span className="block text-[14px] font-medium">{t}</span>
                          <span className="block text-[12px] text-stone">{d}</span>
                        </span>
                      </span>
                      <span className="font-mono text-[11px]">{honest ? (k === "mobile" ? "+$5.50" : "$0") : ""}</span>
                    </label>
                  ))}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="font-serif text-4xl leading-none">Review your order</div>
                <div className="mt-5 space-y-1.5 font-mono text-[12px]">
                  <Row l={`${qty} × Ticket @ $${PRICE}`} r={base} />
                </div>
              </>
            )}

            {(step === 2 || honest) && (
              <div className="mt-2 space-y-1.5 font-mono text-[12px]">
                {step !== 2 && <Row l={`${qty} × Ticket @ $${PRICE}`} r={base} />}
                <Row l="Service fee (18%)" r={service} hot={!honest} />
                <Row l="Facility charge" r={facility} hot={!honest} />
                <Row l="Delivery" r={del} hot={!honest} />
                <Row l="Order processing" r={order} hot={!honest} />
              </div>
            )}

            <div className="mt-5 flex items-end justify-between border-t-2 border-ink pt-3">
              <Label>{step === 2 || honest ? "TOTAL YOU PAY" : "SUBTOTAL"}</Label>
              <div className="flex items-end gap-3">
                {(step === 2 || honest) && <span className="bg-coral px-1.5 py-1 font-mono text-[10px] font-bold">+{pct}%</span>}
                <span className="font-serif text-5xl leading-none tabular-nums">${animated.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              {step > 0 && (
                <button onClick={() => setStep((s) => s - 1)} className="border border-ink px-4 py-3 font-mono text-[11px] uppercase tracking-wider hover:bg-ink hover:text-ivory">
                  Back
                </button>
              )}
              <button
                onClick={() => (step < 2 ? setStep(step + 1) : setStep(0))}
                className="cut-sm flex-1 bg-ink py-3.5 font-mono text-[12px] uppercase tracking-wider text-ivory hover:bg-cobalt"
              >
                {step === 0 ? "Continue" : step === 1 ? "Continue to payment" : "Start over"}
              </button>
            </div>
            {step < 2 && !honest && <p className="mt-3 text-[9px] text-stone/70">Additional fees and taxes calculated at checkout.</p>}
          </div>
        </div>
      </Frame>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Switch on={honest} onChange={setHonest} label="Show all-in price from step 1" />
        <Label className="text-coral">THE REVEAL COMES AT STEP 3 · {pct}% MORE</Label>
      </div>
    </div>
  );
}

function Row({ l, r, hot }: { l: string; r: number; hot?: boolean }) {
  return (
    <div className={cn("flex justify-between", hot && "text-coral")}>
      <span>{l}</span>
      <span>${r.toFixed(2)}</span>
    </div>
  );
}

export const DEMOS = {
  "001": DemoDeadline,
  "002": DemoTinyExit,
  "003": DemoGuilt,
  "004": DemoEndless,
  "005": DemoHiddenCost,
} as const;
