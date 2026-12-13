'use client'

import { useEffect } from "react";

/**
 * Page-wide motion: scroll progress bar, reveal-on-scroll for sections
 * and cards, and cursor-driven light and tilt in the hero.
 */
export function MotionEnhancer() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    // Scroll progress
    const bar = document.createElement("div");
    bar.className = "dc-progress";
    document.body.appendChild(bar);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Reveal on scroll
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main section:not(#hero) h2, main section:not(#hero) p, main section:not(#hero) article, main section:not(#hero) .dc-card, main section:not(#hero) li, main section:not(#hero) a.dc-button, main footer > div > *",
      ),
    );
    const groups = new Map<Element, number>();
    for (const el of targets) {
      const parent = el.parentElement ?? el;
      const i = groups.get(parent) ?? 0;
      groups.set(parent, i + 1);
      el.style.setProperty("--dc-delay", `${Math.min(i, 6) * 90}ms`);
      el.classList.add("dc-reveal");
    }
    let io: IntersectionObserver | null = null;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
    } else {
      io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io?.unobserve(en.target); }
        }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      targets.forEach((el) => io!.observe(el));
    }

    // Hero cursor light + logo tilt
    const hero = document.getElementById("hero");
    const onMove = (e: PointerEvent) => {
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
      hero.style.setProperty("--rx", `${((e.clientY / window.innerHeight) - 0.5) * -14}deg`);
      hero.style.setProperty("--ry", `${((e.clientX / window.innerWidth) - 0.5) * 18}deg`);
    };
    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });

    // Card spotlight
    const onCard = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".dc-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--cx", `${e.clientX - r.left}px`);
      card.style.setProperty("--cy", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onCard, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointermove", onCard);
      io?.disconnect();
      bar.remove();
    };
  }, []);

  return null;
}
