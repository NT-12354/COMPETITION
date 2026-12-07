import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CatKey } from "../data/categories";

export interface Attempt {
  challengeId: string;
  at: number;
  patterns: number;
  hits: number;
  misses: number;
  falseFlags: number;
  hitCats: CatKey[];
  missCats: CatKey[];
  score: number;
  seconds: number;
}

interface Store {
  attempts: Attempt[];
  addAttempt: (a: Attempt) => void;
  reset: () => void;
  labBest: number;
  setLabBest: (n: number) => void;
}

const KEY = "choiceshift.v1";
const Ctx = createContext<Store | null>(null);

function load(): { attempts: Attempt[]; labBest: number } {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return { attempts: Array.isArray(p.attempts) ? p.attempts : [], labBest: Number(p.labBest) || 0 };
    }
  } catch {
    /* ignore */
  }
  return { attempts: [], labBest: 0 };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const addAttempt = useCallback((a: Attempt) => setState((s) => ({ ...s, attempts: [...s.attempts, a] })), []);
  const reset = useCallback(() => setState({ attempts: [], labBest: 0 }), []);
  const setLabBest = useCallback((n: number) => setState((s) => (n > s.labBest ? { ...s, labBest: n } : s)), []);

  const value = useMemo(
    () => ({ attempts: state.attempts, labBest: state.labBest, addAttempt, reset, setLabBest }),
    [state, addAttempt, reset, setLabBest],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("StoreProvider missing");
  return c;
}
