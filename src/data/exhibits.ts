export interface Exhibit {
  id: "001" | "002" | "003" | "004" | "005";
  title: string;
  category: string;
  blurb: string;
  principle: string;
  tell: string;
  counter: string;
  // visual identity
  bg: string;
  fg: string;
  accent: string;
  muted: string;
  border: string;
}

export const EXHIBITS: Exhibit[] = [
  {
    id: "001",
    title: "The False Deadline",
    category: "ARTIFICIAL URGENCY",
    blurb: "A countdown that looks like a promise — and quietly resets when nobody is watching.",
    principle: "Loss aversion + time pressure. When a decision feels perishable, we skip deliberation and act to avoid regret.",
    tell: "Timers that restart on reload, 'only 2 left' counters that never reach zero, deadlines with no stated reason.",
    counter: "Real deadlines name a date and time. Honest interfaces explain what ends, and stay true when you refresh.",
    bg: "bg-lime",
    fg: "text-ink",
    accent: "bg-ink",
    muted: "text-ink/60",
    border: "border-ink",
  },
  {
    id: "002",
    title: "The Tiny Exit",
    category: "VISUAL INTERFERENCE",
    blurb: "Accepting is a billboard. Declining is a whisper. How long does it take you to find it?",
    principle: "Visual salience steers attention. People take the path of least visual resistance, even against their preference.",
    tell: "Giant coloured accept button vs. a grey 9px text link. Reject hidden behind 'Manage options'. Unequal click counts.",
    counter: "Give 'accept' and 'reject' equal size, weight and position. Same layer, same number of clicks.",
    bg: "bg-ink",
    fg: "text-ivory",
    accent: "bg-lime",
    muted: "text-ivory/60",
    border: "border-ivory/30",
  },
  {
    id: "003",
    title: "The Guilt Button",
    category: "CONFIRMSHAMING",
    blurb: "To say no, you must first call yourself something unflattering.",
    principle: "Emotional framing and self-image. We avoid choices that make us feel careless, cheap or foolish.",
    tell: "Decline copy that insults or pities: 'No thanks, I hate saving money.' Cheerful mascots turned sad.",
    counter: "Use neutral, symmetrical verbs: 'Subscribe' and 'No thanks'. The decline should never be a judgement.",
    bg: "bg-coral",
    fg: "text-ink",
    accent: "bg-ink",
    muted: "text-ink/65",
    border: "border-ink",
  },
  {
    id: "004",
    title: "The Endless Exit",
    category: "OBSTRUCTION",
    blurb: "Signing up took one click. Leaving takes a small adventure.",
    principle: "Friction and sunk cost. Each extra screen sheds a few people — and the interface counts on exhaustion.",
    tell: "Cancel buried in settings, mandatory surveys, countdown to 'think it over', phone-only cancellation.",
    counter: "Mirror the sign-up. If joining took one click, leaving takes one click.",
    bg: "bg-cobalt",
    fg: "text-ivory",
    accent: "bg-lime",
    muted: "text-ivory/70",
    border: "border-ivory/40",
  },
  {
    id: "005",
    title: "The Hidden Cost",
    category: "DRIP PRICING",
    blurb: "The price you saw at the start is not the price you pay at the end.",
    principle: "Anchoring and commitment. After investing time in a purchase, we tolerate surprises we'd have refused at the start.",
    tell: "Fees appearing at the last step, 'from' prices, mandatory add-ons labelled optional, taxes 'calculated later'.",
    counter: "Show the all-in price from the first screen. Itemise anything that changes it.",
    bg: "bg-ivory",
    fg: "text-ink",
    accent: "bg-coral",
    muted: "text-ink/60",
    border: "border-ink",
  },
];

export const EXHIBIT_BY_ID = Object.fromEntries(EXHIBITS.map((e) => [e.id, e])) as Record<string, Exhibit>;
