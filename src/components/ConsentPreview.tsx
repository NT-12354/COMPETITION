import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "../utils/cn";

export interface Cfg {
  prominence: number; // 0 = equal … 100 = accept dominates
  wording: "manip" | "neutral" | "clear";
  visibility: "buried" | "link" | "equal";
  spacing: number;
  clarity: number;
  consent: "bundled" | "preticked" | "granular";
  hierarchy: "persuasive" | "balanced" | "informative";
}

export const ORIGINAL: Cfg = {
  prominence: 96,
  wording: "manip",
  visibility: "buried",
  spacing: 8,
  clarity: 6,
  consent: "bundled",
  hierarchy: "persuasive",
};

export const ETHICAL: Cfg = {
  prominence: 0,
  wording: "clear",
  visibility: "equal",
  spacing: 72,
  clarity: 92,
  consent: "granular",
  hierarchy: "informative",
};

const WORDS = {
  manip: { accept: "Yes, make it magical!", reject: "No, I don't care about my experience" },
  neutral: { accept: "Accept all", reject: "Reject all" },
  clear: { accept: "Allow all optional cookies", reject: "Only essential cookies" },
} as const;

const COPY = [
  "By clicking any link or continuing to browse, you consent, pursuant to Art. 6(1)(f), to the processing of device identifiers, browsing telemetry and inferred interests by Parcel Media Ltd. and its 214 affiliated partners for the purposes of profiling, ad delivery, cross-context measurement and product development, revocable per Section 14(c) of our Policy.",
  "We and our partners use cookies for analytics and personalised ads. By continuing you agree to our use of cookies. You can change your settings in our policy.",
  "We'd like to use cookies to measure traffic and show ads. Saying no won't limit what you can read, and you can change your mind any time.",
];

const CATS = [
  { k: "ess", label: "Essential", desc: "Keeps the site working", locked: true },
  { k: "ana", label: "Analytics", desc: "Counts visits so we can improve" },
  { k: "ads", label: "Personalised ads", desc: "Ads based on your activity" },
  { k: "par", label: "Partner sharing", desc: "Shares data with 214 partners" },
];

export function ConsentPreview({ cfg }: { cfg: Cfg }) {
  const [over, setOver] = useState<Record<string, boolean>>({});
  const [manage, setManage] = useState(false);
  const [done, setDone] = useState<null | { kind: string; n: number }>(null);

  useEffect(() => setOver({}), [cfg.consent]);
  useEffect(() => {
    if (cfg.visibility !== "buried") setManage(false);
  }, [cfg.visibility]);

  const def = (k: string) => (k === "ess" ? true : cfg.consent === "granular" ? false : true);
  const on = (k: string) => over[k] ?? def(k);
  const count = CATS.filter((c) => on(c.k)).length;

  const p = cfg.prominence;
  const gap = 6 + cfg.spacing * 0.2;
  const pad = 14 + cfg.spacing * 0.2;
  const fs = 10 + cfg.clarity * 0.05;
  const tier = cfg.clarity < 34 ? 0 : cfg.clarity < 67 ? 1 : 2;
  const bodyColor = `rgba(23,23,23,${0.4 + cfg.clarity * 0.0055})`;
  const words = WORDS[cfg.wording];
  const showToggles = (cfg.consent !== "bundled" && cfg.visibility !== "buried") || manage;
  const row = cfg.visibility === "equal" && cfg.hierarchy !== "persuasive";

  const acceptStyle: CSSProperties = {
    background: "#565BFF",
    color: "#fff",
    padding: `${12 + p * 0.1}px 16px`,
    fontSize: 13 + p * 0.03,
    fontWeight: 700,
    boxShadow: p > 60 ? "0 8px 24px rgba(86,91,255,.45)" : "none",
  };
  const rejectMode = p < 20 ? "solid" : p < 60 ? "outline" : "link";
  const linkSize = Math.max(7, 13 - (p - 60) * 0.15);
  const rejectStyle: CSSProperties =
    rejectMode === "solid"
      ? { ...acceptStyle, boxShadow: "none", padding: `12px 16px`, fontSize: 13 }
      : rejectMode === "outline"
        ? { border: "2px solid #565BFF", color: "#565BFF", padding: `${11 - (p - 20) * 0.05}px 16px`, fontSize: 12, fontWeight: 600 }
        : {
            color: "#8B8982",
            textDecoration: "underline",
            fontSize: linkSize,
            opacity: Math.max(0.45, 1 - (p - 60) * 0.01),
            padding: "4px 0",
          };

  const finish = (kind: string, n: number) => setDone({ kind, n });

  const AcceptBtn = (
    <button
      onClick={() => finish("accepted", 4)}
      className="w-full text-center transition-transform duration-300 hover:scale-[1.02]"
      style={acceptStyle}
    >
      {words.accept}
    </button>
  );
  const RejectBtn = (
    <button onClick={() => finish("rejected", 1)} className="w-full text-center transition-all duration-300 hover:opacity-100" style={rejectStyle}>
      {words.reject}
    </button>
  );

  return (
    <div className="relative min-h-[640px] overflow-hidden bg-[#e7e2d6] text-ink">
      {/* faux article */}
      <div className="p-6 opacity-60">
        <div className="flex items-center justify-between border-b border-ink/30 pb-3">
          <span className="font-serif text-2xl italic">The Parcel</span>
          <span className="font-mono text-[9px] tracking-widest">NEWS · CULTURE · TECH</span>
        </div>
        <div className="mt-5 h-7 w-3/4 bg-ink/30" />
        <div className="mt-2 h-7 w-1/2 bg-ink/30" />
        <div className="mt-5 grid grid-cols-[1fr_120px] gap-4">
          <div className="space-y-2">
            {[100, 94, 98, 72, 96, 90].map((w, i) => (
              <div key={i} className="h-2 bg-ink/20" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="bg-cobalt/50" />
        </div>
      </div>
      <div className="absolute inset-0 bg-ink/35" />

      {/* dialog */}
      <div className="absolute inset-x-3 bottom-3 max-h-[calc(100%-24px)] overflow-y-auto border border-ink bg-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:inset-x-6 sm:bottom-6" style={{ padding: pad }}>
        {done ? (
          <div className="fade-in py-2">
            <div className="font-mono text-[10px] tracking-widest text-stone">PREVIEW RESULT</div>
            <div className="mt-2 font-serif text-3xl leading-none">
              {done.kind === "accepted" ? `All ${done.n} data uses enabled.` : done.kind === "rejected" ? "Only essential cookies enabled." : `${done.n} of 4 data uses enabled.`}
            </div>
            <button onClick={() => setDone(null)} className="mt-4 border border-ink px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider hover:bg-ink hover:text-ivory">
              ↺ Reset preview
            </button>
          </div>
        ) : (
          <div className="fade-in" style={{ display: "grid", gap }}>
            {/* heading by hierarchy */}
            {cfg.hierarchy === "persuasive" && (
              <div>
                <div className="font-serif text-[2.4rem] italic leading-[0.9] text-cobalt">Make your experience magical.</div>
              </div>
            )}
            {cfg.hierarchy === "balanced" && <div className="font-serif text-2xl leading-none">We use cookies</div>}
            {cfg.hierarchy === "informative" && (
              <div>
                <div className="font-mono text-[10px] tracking-widest text-stone">YOUR CHOICE</div>
                <div className="font-serif text-[2rem] leading-none">Your privacy choices</div>
              </div>
            )}

            {cfg.hierarchy === "informative" && (
              <div className="swap border-l-4 border-lime bg-lime/25 px-3 py-2 text-[13px] font-medium leading-snug">
                3 optional uses of your data. All are off unless you switch them on — and you can say no in one click.
              </div>
            )}

            <p className="leading-snug transition-all duration-300" style={{ fontSize: fs, color: bodyColor }}>
              {COPY[tier]}
            </p>

            {/* toggles */}
            {showToggles && (
              <div className="swap divide-y divide-ink/10 border-y border-ink/15">
                {CATS.map((c) => (
                  <div key={c.k} className="flex items-center justify-between gap-3" style={{ padding: `${Math.max(3, gap * 0.45)}px 0` }}>
                    <div>
                      <div className="text-[13px] font-semibold leading-tight">{c.label}</div>
                      <div className="leading-tight" style={{ fontSize: Math.max(9, fs - 1.5), color: bodyColor }}>
                        {c.desc}
                      </div>
                    </div>
                    <button
                      role="switch"
                      aria-checked={on(c.k)}
                      aria-label={c.label}
                      disabled={c.locked}
                      onClick={() => setOver((o) => ({ ...o, [c.k]: !on(c.k) }))}
                      className={cn("relative h-5 w-10 shrink-0 transition-colors", on(c.k) ? "bg-cobalt" : "bg-ink/25", c.locked && "opacity-50")}
                    >
                      <span className={cn("absolute top-0.5 h-4 w-4 bg-white transition-all duration-300", on(c.k) ? "left-[22px]" : "left-0.5")} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {cfg.consent === "bundled" && !manage && (
              <div className="text-[10px] italic" style={{ color: bodyColor }}>
                Continuing means you agree to all of the above.
              </div>
            )}

            {/* actions */}
            {cfg.visibility === "buried" ? (
              <div style={{ display: "grid", gap }}>
                {AcceptBtn}
                <div className="flex items-center justify-between">
                  <button onClick={() => setManage((m) => !m)} className="text-[9px] text-stone underline">
                    {manage ? "Hide options" : "Manage options"}
                  </button>
                  {manage && (
                    <div className="flex items-center gap-3">
                      <button onClick={() => finish("saved", count)} className="text-[9px] text-stone underline">
                        save
                      </button>
                      <button onClick={() => finish("rejected", 1)} className="text-[8px] text-stone/70 underline">
                        reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div style={row ? { display: "grid", gridTemplateColumns: "1fr 1fr", gap } : { display: "grid", gap }}>
                {row && cfg.hierarchy === "informative" ? (
                  <>
                    {RejectBtn}
                    {AcceptBtn}
                  </>
                ) : (
                  <>
                    {AcceptBtn}
                    <div className={rejectMode === "link" ? "text-center" : ""}>{RejectBtn}</div>
                  </>
                )}
              </div>
            )}

            {cfg.visibility !== "buried" && cfg.consent !== "bundled" && (
              <button onClick={() => finish("saved", count)} className="justify-self-start text-[12px] text-cobalt underline underline-offset-2">
                Save my choices ({count} of 4 on)
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
