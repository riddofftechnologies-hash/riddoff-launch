import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { origin, titleFor, type SitePage } from "./routes";

export function useMotion() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("still", paused);
    return () => document.documentElement.classList.remove("still");
  }, [paused]);
  return { paused, onToggleMotion: () => setPaused((value) => !value) };
}

function setMetadata(page: SitePage) {
  const title = titleFor(page);
  document.title = title;
  const url = origin + page.path;
  document.querySelector("link[rel=canonical]")?.setAttribute("href", url);
  const values: Record<string, string> = {
    description: page.description,
    robots: page.id === "missing" ? "noindex,follow" : "index,follow",
    "og:title": title,
    "og:description": page.description,
    "og:url": url,
    "og:image": origin + page.image,
  };
  for (const [key, value] of Object.entries(values)) {
    const attr = key.startsWith("og:") ? "property" : "name";
    document
      .querySelector(`meta[${attr}="${key}"]`)
      ?.setAttribute("content", value);
  }
}

export function usePage(page: SitePage, paused: boolean) {
  const location = useLocation();
  const navigation = useNavigationType();
  const previous = useRef<string>();
  const positions = useRef(new Map<string, number>());
  useEffect(() => setMetadata(page), [page]);
  useEffect(() => {
    if (!("scrollRestoration" in history)) return;
    const before = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = before;
    };
  }, []);
  useEffect(() => {
    const key = location.key;
    const remembered =
      navigation === "POP" ? positions.current.get(key) : undefined;
    const target =
      location.hash && document.getElementById(location.hash.slice(1));
    if (previous.current !== undefined) {
      document.getElementById("main")?.focus({ preventScroll: true });
      if (!target || remembered !== undefined)
        window.scrollTo({ top: remembered ?? 0, behavior: "instant" });
    }
    if (target && remembered === undefined)
      target.scrollIntoView({ behavior: "instant" });
    previous.current = key;
    const cache = positions.current;
    const remember = () => cache.set(key, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [location, navigation]);
  useEffect(() => {
    if (paused || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px 4% 0px" },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((node) => observer.observe(node));
    document.documentElement.classList.add("motion-ready");
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, [page, paused]);
}
