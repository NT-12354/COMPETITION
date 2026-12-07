import { createContext, useContext } from "react";

export type Path = "/" | "/explore" | "/experiments" | "/lab" | "/about" | "/profile";

export const PATHS: Path[] = ["/", "/explore", "/experiments", "/lab", "/about", "/profile"];

export function parsePath(): Path {
  const h = window.location.hash.replace(/^#/, "") || "/";
  return (PATHS.includes(h as Path) ? h : "/") as Path;
}

interface NavCtx {
  path: Path;
  go: (to: Path) => void;
}

export const NavContext = createContext<NavCtx>({ path: "/", go: () => {} });
export const useNav = () => useContext(NavContext);

export const PATH_LABEL: Record<Path, string> = {
  "/": "HOME",
  "/explore": "EXPLORE",
  "/experiments": "EXPERIMENTS",
  "/lab": "REDESIGN LAB",
  "/about": "ABOUT",
  "/profile": "AWARENESS PROFILE",
};
