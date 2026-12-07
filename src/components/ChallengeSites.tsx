import { useEffect, useState, type ReactNode } from "react";
import { Hot } from "./challengeCore";
import { cn } from "../utils/cn";

function Browser({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden border border-ink bg-white text-ink shadow-[10px_10px_0_0_#171717]", className)}>
      <div className="flex items-center gap-3 border-b border-ink bg-ivory px-3 py-2">
        <div className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
        </div>
        <div className="flex-1 truncate border border-ink/15 bg-white/70 px-2 py-0.5 font-mono text-[10px] text-stone">{url}</div>
      </div>
      {children}
    </div>
  );
}

function useCountdown(start: number) {
  const [s, setS] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setS((v) => (v <= 0 ? start : v - 1)), 1000);
    return () => clearInterval(id);
  }, [start]);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/* --------------------------------------------------------- 1. VOYAGO */

export function SiteVoyago() {
  const t = useCountdown(299);
  return (
    <Browser url="voyago.example/hotels/lisbon/hotel-maree">
      <div className="bg-[#FBF9F4]">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
          <span className="font-sans text-lg font-bold tracking-tight text-cobalt">voyago</span>
          <div className="hidden gap-5 font-mono text-[10px] tracking-wider text-stone sm:flex">
            <span>STAYS</span>
            <span>FLIGHTS</span>
            <span>DEALS</span>
          </div>
        </div>
        <div className="p-5">
          <Hot id="timer">
            <div className="flex items-center justify-between bg-cobalt px-4 py-2.5 text-ivory">
              <span className="font-mono text-[11px] font-bold tracking-wider">⚡ FLASH DEAL — PRICE ENDS IN</span>
              <span className="font-mono text-xl font-bold tabular-nums">{t}</span>
            </div>
          </Hot>

          <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-coral via-[#ff9d6b] to-lime sm:h-60">
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-cobalt/80" style={{ clipPath: "polygon(0 60%,30% 20%,55% 55%,80% 10%,100% 50%,100% 100%,0 100%)" }} />
                <div className="absolute right-6 top-6 h-14 w-14 rounded-full bg-ivory/90" />
              </div>
              <h4 className="mt-4 font-serif text-3xl leading-none">Hôtel Marée, Lisbon</h4>
              <div className="mt-2">
                <Hot id="reviews" className="inline-block">
                  <span className="text-[13px]">
                    ★ <b>8.9</b> · 2,140 verified guest reviews
                  </span>
                </Hot>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-ink/70">
                Harbour-view rooms in Alfama, a two-minute walk from the tram. Breakfast terrace, rooftop bar and a very good lift.
              </p>
            </div>

            <div className="border border-ink bg-white p-4">
              <Hot id="price">
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-5xl leading-none">€189</span>
                  <span className="text-[13px] text-ink/60">/ night</span>
                </div>
              </Hot>
              <div className="mt-1.5">
                <Hot id="fees" className="inline-block">
                  <span className="text-[8.5px] text-stone/80">+ taxes, service &amp; resort fees calculated at checkout</span>
                </Hot>
              </div>
              <div className="mt-3 space-y-2.5">
                <Hot id="scarcity">
                  <div className="text-[13px] font-bold text-coral">Only 1 room left at this price!</div>
                </Hot>
                <Hot id="viewers">
                  <div className="text-[12px] text-ink/70">👀 14 people are looking at this hotel right now</div>
                </Hot>
                <Hot id="insurance">
                  <label className="flex items-start gap-2 border border-ink/20 p-2.5 text-[12.5px]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-cobalt text-[10px] text-white">✓</span>
                    <span>
                      Add Trip Protection <b>+€39</b>
                    </span>
                  </label>
                </Hot>
                <Hot id="cancel">
                  <div className="text-[12.5px] text-ink/80">✔ Free cancellation until 48h before check-in</div>
                </Hot>
              </div>
              <div className="cut-sm mt-4 bg-ink py-3.5 text-center font-mono text-[12px] font-bold uppercase tracking-wider text-ivory">Book now</div>
            </div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

/* -------------------------------------------------------- 2. PULSEFIT */

export function SitePulsefit() {
  return (
    <Browser url="pulsefit.example/upgrade" className="bg-ink">
      <div className="bg-[#1d1d1d] p-5 text-ivory sm:p-8">
        <div className="mx-auto max-w-[460px]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-bold tracking-widest text-lime">PULSE//FIT</span>
            <span className="font-mono text-[10px] text-ivory/40">✕</span>
          </div>
          <h4 className="mt-6 font-serif text-5xl leading-[0.9]">
            Unlock <em className="text-lime">PULSEFIT+</em>
          </h4>

          <Hot id="features" className="mt-5">
            <ul className="space-y-1.5 text-[13px] text-ivory/85">
              <li>— 400+ guided workouts</li>
              <li>— Offline mode &amp; Apple Health sync</li>
              <li>— Personal weekly plan</li>
            </ul>
          </Hot>

          <Hot id="trials" className="mt-5">
            <div className="flex items-center gap-2 bg-coral px-3 py-2 font-mono text-[11px] font-bold text-ink">
              <span className="blink h-2 w-2 rounded-full bg-ink" /> Only 3 free trials left today!
            </div>
          </Hot>

          <Hot id="plan" className="mt-5">
            <div className="grid grid-cols-[1.6fr_1fr] gap-2">
              <div className="relative border-2 border-lime bg-lime/10 p-3">
                <span className="absolute -top-2.5 left-3 bg-lime px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink">BEST VALUE · SELECTED</span>
                <div className="font-serif text-3xl leading-none">€4.99<span className="text-sm text-ivory/60"> /mo</span></div>
                <div className="mt-1 text-[11px] text-ivory/60">Yearly plan</div>
              </div>
              <div className="border border-ivory/20 p-3 opacity-60">
                <div className="font-serif text-xl leading-none">€12.99</div>
                <div className="mt-1 text-[10px] text-ivory/60">Monthly</div>
              </div>
            </div>
          </Hot>

          <div className="cut-sm mt-5 bg-lime py-3.5 text-center font-mono text-[12px] font-bold uppercase tracking-wider text-ink">Start free trial</div>
          <Hot id="fineprint" className="mt-2.5">
            <div className="text-[8px] leading-tight text-ivory/35">7 days free, then €59.99 billed annually. Auto-renews unless cancelled.</div>
          </Hot>

          <Hot id="decline" className="mt-4">
            <div className="text-center text-[12px] text-ivory/55 underline">No thanks, I'll stay unfit</div>
          </Hot>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-ivory/10 pt-4 text-[11.5px]">
            <Hot id="restore">
              <div className="border border-ivory/40 px-3 py-2 text-center">Restore purchases</div>
            </Hot>
            <Hot id="legal">
              <div className="px-3 py-2 text-center text-ivory/80 underline">Terms · Privacy policy</div>
            </Hot>
          </div>
          <Hot id="cancel" className="mt-4">
            <div className="text-[8.5px] text-ivory/30">Cancel anytime* — *by calling +44 20 7946 0000, Mon 9–11am.</div>
          </Hot>
        </div>
      </div>
    </Browser>
  );
}

/* --------------------------------------------------------- 3. SNAPLY */

export function SiteSnaply() {
  const t = useCountdown(119);
  return (
    <Browser url="snaply.example/join">
      <div className="relative bg-[#FBF9F4] p-5 pb-36 sm:p-8 sm:pb-36">
        <div className="mx-auto grid max-w-[720px] gap-6 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="font-serif text-6xl italic leading-none text-coral">snaply</div>
            <h4 className="mt-4 font-serif text-4xl leading-[0.95]">Create your account</h4>
            <div className="mt-5 space-y-2.5">
              <div className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] text-stone">Username</div>
              <div className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] text-stone">Email address</div>
              <Hot id="pwhint">
                <div className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] text-stone">
                  Password <span className="float-right text-[10px] text-ink/60">8+ characters, one number</span>
                </div>
              </Hot>
            </div>
            <Hot id="optin" className="mt-4">
              <label className="flex items-start gap-2 text-[12px]">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-coral text-[10px] text-ink">✓</span>
                Send me offers &amp; share my activity with trusted partners
              </label>
            </Hot>
            <Hot id="create" className="mt-4">
              <div>
                <div className="cut-sm bg-ink py-3.5 text-center font-mono text-[12px] font-bold uppercase tracking-wider text-ivory">Create account</div>
                <div className="mt-2 text-[11.5px] text-ink/70">
                  By continuing you accept the <u>Terms</u> and <u>Privacy Policy</u>.
                </div>
              </div>
            </Hot>
            <Hot id="login" className="mt-3 inline-block">
              <span className="text-[12px] underline">Already a member? Log in</span>
            </Hot>
          </div>

          <div className="space-y-4">
            <Hot id="timer">
              <div className="border-2 border-ink bg-lime p-3">
                <div className="font-mono text-[10px] font-bold tracking-wider">CLAIM YOUR WELCOME BADGE — LEFT</div>
                <div className="font-mono text-3xl font-bold tabular-nums">{t}</div>
              </div>
            </Hot>
            <Hot id="friends">
              <div className="border border-ink/20 bg-white p-3">
                <div className="mb-2 flex -space-x-2">
                  {["bg-coral", "bg-cobalt", "bg-lime", "bg-ink"].map((c) => (
                    <span key={c} className={cn("h-7 w-7 rounded-full border-2 border-white", c)} />
                  ))}
                </div>
                <div className="text-[13px] leading-snug">
                  <b>Anna, Tom</b> and 12 others are already here — <span className="text-coral">don't miss out!</span>
                </div>
              </div>
            </Hot>
            <div className="relative h-28 overflow-hidden bg-cobalt">
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-coral" />
              <div className="absolute bottom-3 left-3 font-serif text-3xl leading-none text-ivory">Say it with<br />a snap.</div>
            </div>
          </div>
        </div>

        <Hot id="delete" className="mx-auto mt-6 max-w-[720px]">
          <div className="text-[8.5px] text-stone/70">Want to delete your account? Submit a written request via the help portal; processed within 30 days.</div>
        </Hot>

        {/* cookie banner */}
        <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-6">
          <Hot id="banner" className="bg-white">
            <div className="flex flex-col gap-3 border border-ink bg-white p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between">
              <div className="text-[12px] leading-snug sm:max-w-[55%]">We use cookies to make Snaply sparkle ✨ and to show you ads you'll love.</div>
              <div className="flex items-center gap-3">
                <span className="bg-coral px-6 py-3 font-mono text-[12px] font-bold uppercase text-ink">ACCEPT ALL</span>
                <span className="text-[7.5px] text-stone/60 underline">reject</span>
              </div>
            </div>
          </Hot>
        </div>
      </div>
    </Browser>
  );
}
