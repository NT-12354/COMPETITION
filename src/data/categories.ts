export type CatKey =
  | "urgency"
  | "scarcity"
  | "social"
  | "sneaking"
  | "shaming"
  | "interference"
  | "obstruction"
  | "cost";

export interface Category {
  key: CatKey;
  label: string;
  blurb: string;
  color: string; // tailwind bg class
  exhibit?: string; // exhibit id to revisit
}

export const CATEGORIES: Category[] = [
  {
    key: "urgency",
    label: "False Urgency",
    blurb: "Clocks and deadlines that pressure you into deciding before you've thought.",
    color: "bg-lime",
    exhibit: "001",
  },
  {
    key: "scarcity",
    label: "Fake Scarcity",
    blurb: "Claims of low stock or limited places that trigger fear of missing out.",
    color: "bg-lime",
    exhibit: "001",
  },
  {
    key: "social",
    label: "Staged Social Proof",
    blurb: "Crowd signals — viewers, buyers, friends — used as nudges rather than facts.",
    color: "bg-cobalt",
  },
  {
    key: "sneaking",
    label: "Sneaking & Defaults",
    blurb: "Pre-ticked boxes and pre-selected options that work in your name, not for you.",
    color: "bg-coral",
  },
  {
    key: "shaming",
    label: "Confirmshaming",
    blurb: "Decline buttons worded to make you feel foolish or guilty for saying no.",
    color: "bg-coral",
    exhibit: "003",
  },
  {
    key: "interference",
    label: "Visual Interference",
    blurb: "Hierarchy, size and contrast tuned so that one option swallows the others.",
    color: "bg-cobalt",
    exhibit: "002",
  },
  {
    key: "obstruction",
    label: "Obstruction",
    blurb: "Exits made slow, hidden or tedious — easy to enter, hard to leave.",
    color: "bg-cobalt",
    exhibit: "004",
  },
  {
    key: "cost",
    label: "Hidden Costs",
    blurb: "Important price or billing facts revealed late, small, or not at all.",
    color: "bg-lime",
    exhibit: "005",
  },
];

export const CAT_BY_KEY = Object.fromEntries(CATEGORIES.map((c) => [c.key, c])) as Record<CatKey, Category>;
