import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NavContext, PATH_LABEL, parsePath, type Path } from "./lib/nav";
import { StoreProvider } from "./lib/store";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/ui";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Experiments from "./pages/Experiments";
import Lab from "./pages/Lab";
import About from "./pages/About";
import Profile from "./pages/Profile";

type Curtain = "idle" | "cover" | "reveal";

export default function App() {
  const [path, setPath] = useState<Path>(parsePath);
  const [curtain, setCurtain] = useState<Curtain>("idle");
  const [dest, setDest] = useState<Path>("/");
  const pathRef = useRef(path);
  const busy = useRef(false);
  pathRef.current = path;

  const go = useCallback((to: Path) => {
    if (busy.current) return;
    if (to === pathRef.current) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    busy.current = true;
    setDest(to);
    setCurtain("cover");
    setTimeout(() => {
      window.location.hash = to;
      setPath(to);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setCurtain("reveal");
      setTimeout(() => {
        setCurtain("idle");
        busy.current = false;
      }, 650);
    }, 600);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const p = parsePath();
      if (p !== pathRef.current) {
        setPath(p);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const labels: Record<Path, string> = {
      "/": "CHOICE//SHIFT — An Interactive Museum of Digital Manipulation",
      "/explore": "Exhibition — CHOICE//SHIFT",
      "/experiments": "Experiments — CHOICE//SHIFT",
      "/lab": "Redesign Lab — CHOICE//SHIFT",
      "/about": "About — CHOICE//SHIFT",
      "/profile": "Awareness Profile — CHOICE//SHIFT",
    };
    document.title = labels[path];
  }, [path]);

  const ctx = useMemo(() => ({ path, go }), [path, go]);

  return (
    <StoreProvider>
      <NavContext.Provider value={ctx}>
        <div className="relative min-h-screen">
          <Nav />
          <main key={path} className="page-enter">
            {path === "/" && <Home />}
            {path === "/explore" && <Explore />}
            {path === "/experiments" && <Experiments />}
            {path === "/lab" && <Lab />}
            {path === "/about" && <About />}
            {path === "/profile" && <Profile />}
          </main>
          <Footer />
        </div>

        {/* page transition curtain */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[150] flex items-end bg-ink p-6 text-ivory md:p-12"
          style={{
            transform: curtain === "idle" ? "translateY(100%)" : curtain === "cover" ? "translateY(0)" : "translateY(-100%)",
            transition: curtain === "idle" ? "none" : "transform 600ms cubic-bezier(.76,0,.24,1)",
            pointerEvents: curtain === "idle" ? "none" : "auto",
          }}
        >
          <div className="flex w-full items-end justify-between">
            <div>
              <div className="font-mono text-[11px] tracking-[0.18em] text-lime">NOW ENTERING</div>
              <div className="mt-2 font-serif text-[clamp(2.5rem,8vw,7rem)] leading-none">
                {PATH_LABEL[dest]}
                <span className="text-coral">.</span>
              </div>
            </div>
            <div className="hidden font-mono text-[11px] tracking-[0.18em] text-ivory/50 md:block">CHOICE//SHIFT</div>
          </div>
        </div>
        <Cursor />
      </NavContext.Provider>
    </StoreProvider>
  );
}
