import type { ComponentType } from "react";
import type { ChElement } from "../components/challengeCore";
import { SitePulsefit, SiteSnaply, SiteVoyago } from "../components/ChallengeSites";

export interface Challenge {
  id: string;
  code: string;
  title: string;
  brand: string;
  mission: string;
  accent: string;
  elements: ChElement[];
  Site: ComponentType;
}

const FAIR = (id: string, label: string, why: string): ChElement => ({
  id,
  label,
  pattern: false,
  principle: "Fair design",
  why,
});

export const CHALLENGES: Challenge[] = [
  {
    id: "voyago",
    code: "CASE 01",
    title: "The Hotel Booking",
    brand: "Voyago",
    mission: "You want one night in Lisbon. Find what's trying to rush, upsell or hide things from you.",
    accent: "bg-cobalt text-ivory",
    Site: SiteVoyago,
    elements: [
      {
        id: "timer",
        label: "“Flash deal” countdown",
        pattern: true,
        category: "urgency",
        principle: "Artificial urgency · loss aversion",
        why: "A ticking clock turns a calm comparison into a race. People hate losing a deal more than they enjoy gaining one, so they skip comparing alternatives. This timer loops — it restarts at zero.",
      },
      {
        id: "scarcity",
        label: "“Only 1 room left”",
        pattern: true,
        category: "scarcity",
        principle: "Scarcity heuristic",
        why: "We read scarcity as a signal of value. A red, exclamation-marked stock claim with no source pushes you to book before checking other sites — and it's rarely verifiable.",
      },
      {
        id: "viewers",
        label: "“14 people are looking…”",
        pattern: true,
        category: "social",
        principle: "Social proof · bandwagon effect",
        why: "Other people's attention feels like validation and competition at once. The number is unsourced and usually generated; it exists to make you feel the room might vanish.",
      },
      {
        id: "insurance",
        label: "Pre-ticked Trip Protection",
        pattern: true,
        category: "sneaking",
        principle: "Default effect · sneaking",
        why: "Most people never change defaults. A pre-ticked add-on quietly raises the bill by €39 and relies on you not noticing it was added on your behalf.",
      },
      {
        id: "fees",
        label: "“Fees calculated at checkout”",
        pattern: true,
        category: "cost",
        principle: "Drip pricing · anchoring",
        why: "The headline €189 becomes your anchor. Fees arrive later in tiny type, after you've invested effort — making it psychologically harder to walk away.",
      },
      FAIR("price", "Nightly price", "Clear, legible and prominent. Showing the main price boldly is what honest design does — the problem is only what's left out around it."),
      FAIR("cancel", "Free-cancellation note", "A plain, specific, verifiable statement about your rights. It reduces risk instead of exploiting it."),
      FAIR("reviews", "Verified review score", "Cites a number and a source (verified guests). Evidence, not pressure — you can check it and decide."),
    ],
  },
  {
    id: "pulsefit",
    code: "CASE 02",
    title: "The Fitness Paywall",
    brand: "PulseFit",
    mission: "You just want to try a workout app. Spot every trick between you and an easy 'no thanks'.",
    accent: "bg-lime text-ink",
    Site: SitePulsefit,
    elements: [
      {
        id: "trials",
        label: "“Only 3 free trials left today”",
        pattern: true,
        category: "scarcity",
        principle: "Fake scarcity",
        why: "Digital trials are unlimited by nature. A flashing quota creates artificial competition so you'll start now instead of reading the terms.",
      },
      {
        id: "plan",
        label: "Pre-selected “Best value” yearly plan",
        pattern: true,
        category: "sneaking",
        principle: "Default effect · decoy pricing",
        why: "The €4.99/mo figure hides a €59.99 annual commitment, while the monthly option is dimmed. The biggest commitment is chosen for you.",
      },
      {
        id: "fineprint",
        label: "Billing terms in 8px grey",
        pattern: true,
        category: "cost",
        principle: "Information burying",
        why: "What matters most — you'll be charged €59.99 automatically — is the least visible text on the screen. Low contrast and tiny size make it effectively unread.",
      },
      {
        id: "decline",
        label: "“No thanks, I'll stay unfit”",
        pattern: true,
        category: "shaming",
        principle: "Confirmshaming · self-image",
        why: "Declining requires agreeing with an insult. People protect their self-image, so the wording makes 'no' feel more costly than it is.",
      },
      {
        id: "cancel",
        label: "Phone-only cancellation, 9–11am",
        pattern: true,
        category: "obstruction",
        principle: "Friction · roach motel",
        why: "Subscribing takes one tap; cancelling requires a call in a two-hour window. The effort gap converts intent-to-cancel into continued payments.",
      },
      FAIR("features", "Feature list", "Says what you get in plain, honest terms. Persuasive, yes — but with information you can verify."),
      FAIR("restore", "Restore purchases", "A clear, equal-weight utility button. It serves a real need and hides nothing."),
      FAIR("legal", "Terms & privacy links", "Legible, standard placement. Compare with the billing terms above — these are readable."),
    ],
  },
  {
    id: "snaply",
    code: "CASE 03",
    title: "The Social Sign-up",
    brand: "Snaply",
    mission: "Joining should take thirty seconds. Find the nudges that want more than you meant to give.",
    accent: "bg-coral text-ink",
    Site: SiteSnaply,
    elements: [
      {
        id: "timer",
        label: "Welcome-badge countdown",
        pattern: true,
        category: "urgency",
        principle: "Artificial urgency",
        why: "A badge with a deadline has no real cost to wait — but the clock makes registering feel perishable, nudging you past hesitation about what you're agreeing to.",
      },
      {
        id: "friends",
        label: "“Anna, Tom and 12 others…”",
        pattern: true,
        category: "social",
        principle: "Social proof · FOMO",
        why: "Named people create belonging and fear of missing out. It's generic copy, not a real signal from your actual contacts.",
      },
      {
        id: "optin",
        label: "Pre-ticked data-sharing box",
        pattern: true,
        category: "sneaking",
        principle: "Default effect · privacy zuckering",
        why: "Consent that's pre-ticked isn't consent. It bundles marketing with data sharing and counts on you pressing 'Create account' without reading.",
      },
      {
        id: "banner",
        label: "Cookie banner: ACCEPT ALL vs “reject”",
        pattern: true,
        category: "interference",
        principle: "Visual salience · choice architecture",
        why: "One option is a solid button; the other is a 7px link. Attention follows contrast, so the design makes the preferred answer the only visible answer.",
      },
      {
        id: "delete",
        label: "“Written request, 30 days” deletion",
        pattern: true,
        category: "obstruction",
        principle: "Sludge · friction asymmetry",
        why: "Account creation: 30 seconds. Account deletion: a letter and a month. The asymmetry is the design.",
      },
      FAIR("create", "Create-account button with terms", "A single clear action, with the legal terms in readable size directly beneath it. No tricks."),
      FAIR("login", "“Already a member? Log in”", "A plain, honest alternative path. Nothing is hidden or shamed."),
      FAIR("pwhint", "Password rule hint", "Helpful guidance placed where you need it, before you make a mistake. That's good UX, not manipulation."),
    ],
  },
];
