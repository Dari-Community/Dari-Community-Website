'use client'

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/icon";
import type { Principle } from "@/components/principles";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * A pack of cards pinned while the section scrolls by.
 * Desktop: the pack fans open into a row, holds, then gathers back.
 * Mobile: cards are dealt one by one from the pack, then gathered back.
 */
export function PrinciplesDeck({ principles, children }: { principles: Principle[]; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current;
    if (!track || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.dataset.static = "1";
      return;
    }
    const n = principles.length;
    let raf = 0;

    const render = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = clamp(-rect.top / (total || 1));
      const w = stage.clientWidth;
      const desktop = w >= 900;
      const cardW = cardRefs.current[0]?.offsetWidth ?? 260;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const fromTop = i; // card 01 sits on top of the pack
        // closed pose: neat pile with a little jitter
        const jitterR = (i % 2 ? 1 : -1) * (2 + i * 1.3);
        const pileY = fromTop * -6;
        let x = 0, y = pileY, r = jitterR, s = 1 - fromTop * 0.025, z = n - i, o = 1;

        if (desktop) {
          // 0–.18 closed, .18–.45 open, .45–.75 hold, .75–.95 close
          const open = p < 0.18 ? 0 : p < 0.45 ? ease((p - 0.18) / 0.27) : p < 0.75 ? 1 : p < 0.95 ? 1 - ease((p - 0.75) / 0.2) : 0;
          const gap = Math.min(16, (w - cardW * n) / (n - 1));
          const rowW = cardW * n + gap * (n - 1);
          // RTL: first card on the right
          const rtl = getComputedStyle(stage).direction === "rtl";
          const targetX = (rowW / 2 - cardW / 2 - i * (cardW + gap)) * (rtl ? 1 : -1);
          const arc = Math.abs(i - (n - 1) / 2);
          x = targetX * open;
          y = pileY * (1 - open) + arc * arc * 6 * open * (1 - open) * 4 - Math.sin(open * Math.PI) * 30;
          r = jitterR * (1 - open) + (i - (n - 1) / 2) * -8 * Math.sin(open * Math.PI);
          s = s + (1 - s) * open;
          z = open > 0.5 ? n - Math.round(arc) : n - i;
        } else {
          // mobile: flip through the pack; each top card flies off, the last one stays
          const span = 0.72 / (n - 1);
          const start = 0.08;
          const local = i < n - 1 ? clamp((p - start - i * span) / span) : 0;
          const gather = p > 0.85 ? ease((p - 0.85) / 0.15) : 0;
          const out = ease(local) * (1 - gather);
          x = (getComputedStyle(stage).direction === "rtl" ? -1 : 1) * out * w * 1.05;
          y = pileY + out * 40;
          r = jitterR * (1 - out) - out * 22;
          o = 1 - out;
          const current = Math.min(n - 1, Math.floor(clamp((p - start) / 0.72) * (n - 1) + (p > start + 0.72 ? 1 : 0)));
          card.dataset.active = i === current && gather === 0 ? "1" : "0";
        }
        card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`;
        card.style.zIndex = String(10 + z);
        card.style.opacity = String(o);
      });

      const activeIdx = Math.min(n - 1, Math.floor(clamp((p - 0.08) / 0.72) * (n - 1) + (p > 0.8 ? 1 : 0)));
      dotRefs.current.forEach((d, i) => d && (d.dataset.on = i === activeIdx ? "1" : "0"));
      stage.style.setProperty("--deck-p", p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render); };
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [principles.length]);

  return (
    <div ref={trackRef} className="dc-deck-track relative h-[340vh] md:h-[300vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5 pt-20 sm:px-8 md:pt-24 lg:px-10">{children}</div>
        <div ref={stageRef} className="dc-deck-stage relative mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-5 sm:px-8 lg:px-10">
          <div className="dc-deck-glow pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#075BFF]/20 blur-[90px]" />
          {principles.map((p, i) => (
            <article
              key={p.n}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="dc-deck-card dc-card group absolute w-[250px] rounded-2xl border border-white/[.1] bg-[#0d0e1c] p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] sm:w-[220px] lg:w-[228px]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#606078]">{p.n}</span>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#00D9FF]/20 bg-[#00D9FF]/[.06] text-[#55DFFF] transition duration-300 group-hover:scale-110 group-hover:text-[#A88BFF]"><Icon name={p.icon} className="h-5 w-5" /></span>
              </div>
              <p className="mt-8 text-[9px] font-bold tracking-[.15em] text-[#77778F]" dir="ltr">{p.en}</p>
              <h3 className="mt-3 text-base font-extrabold leading-7">{p.title}</h3>
              <p className="mt-3 text-xs leading-7 text-[#9292AA]">{p.text}</p>
              <div className="mt-6 h-px w-full dc-line opacity-40 transition group-hover:opacity-100" />
            </article>
          ))}
        </div>
        <div className="mx-auto mb-8 flex gap-2 md:hidden" aria-hidden="true">
          {principles.map((p, i) => <span key={p.n} ref={(el) => { dotRefs.current[i] = el; }} className="dc-deck-dot h-1.5 w-1.5 rounded-full bg-white/20" />)}
        </div>
      </div>
    </div>
  );
}
