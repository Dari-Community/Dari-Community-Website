'use client'

export function MotionStyles() {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap');
      .dc-site { font-family: 'Vazirmatn', Tahoma, sans-serif; }
      .dc-grid { background-image: linear-gradient(rgba(115,130,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(115,130,255,.055) 1px, transparent 1px); background-size: 58px 58px; mask-image: linear-gradient(to bottom, black, transparent 90%); }
      .dc-noise:before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.12; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E"); }
      .dc-glow { box-shadow: 0 0 70px rgba(0,105,255,.16), 0 0 130px rgba(125,43,255,.10); }
      .dc-gradient-text { background:linear-gradient(100deg,#f7fbff 4%,#70e8ff 44%,#9b75ff 90%); -webkit-background-clip:text; background-clip:text; color:transparent; }
      .dc-float { animation: dc-float 7s ease-in-out infinite; }
      .dc-orbit { animation: dc-spin 28s linear infinite; }
      .dc-pulse { animation: dc-pulse 5s ease-in-out infinite; }
      .dc-enter { animation: dc-enter .9s cubic-bezier(.2,.8,.2,1) both; }
      .dc-delay-1 { animation-delay:.12s; } .dc-delay-2 { animation-delay:.24s; } .dc-delay-3 { animation-delay:.36s; }
      .dc-card { transition: transform .35s ease, border-color .35s ease, background .35s ease, box-shadow .35s ease; }
      .dc-card:hover { transform:translateY(-7px); border-color:rgba(0,217,255,.42); background:rgba(22,25,49,.82); box-shadow:0 22px 70px rgba(0,80,255,.12); }
      .dc-button { transition:transform .25s ease, box-shadow .25s ease, background .25s ease; }
      .dc-button:hover { transform:translateY(-3px); box-shadow:0 12px 36px rgba(0,125,255,.25); }
      .dc-line { background:linear-gradient(90deg,transparent,rgba(0,217,255,.65),rgba(121,43,255,.65),transparent); }
      .dc-scroll { animation:dc-scroll 1.8s ease-in-out infinite; }
      @keyframes dc-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
      @keyframes dc-spin { to{transform:rotate(360deg)} }
      @keyframes dc-pulse { 0%,100%{opacity:.55;transform:scale(.96)} 50%{opacity:1;transform:scale(1.04)} }
      @keyframes dc-enter { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      @keyframes dc-scroll { 0%,100%{transform:translateY(0);opacity:.45} 50%{transform:translateY(8px);opacity:1} }

      /* ---- Hero: premium motion ---- */
      .dc-progress { position:fixed; inset:0 0 auto 0; height:2px; z-index:60; transform-origin:right; transform:scaleX(0); background:linear-gradient(90deg,#792BFF,#00D9FF,#075BFF); box-shadow:0 0 12px rgba(0,217,255,.6); pointer-events:none; }
      .dc-scene { -webkit-mask-image: radial-gradient(ellipse at center, #000 58%, transparent 74%); mask-image: radial-gradient(ellipse at center, #000 58%, transparent 74%); }
      .dc-scene-canvas { width:100% !important; height:100% !important; display:block; opacity:0; transition:opacity .4s linear; }
      .dc-spotlight { background: radial-gradient(520px circle at var(--mx,70%) var(--my,30%), rgba(0,217,255,.09), rgba(121,43,255,.05) 40%, transparent 70%); transition: background .1s linear; }
      .dc-grid-move { animation: dc-grid 22s linear infinite; }
      .dc-aurora { animation: dc-aurora 12s ease-in-out infinite; }
      .dc-aurora-2 { animation-duration: 15s; animation-direction: reverse; }
      .dc-line-mask { display:block; overflow:hidden; padding-bottom:.08em; margin-bottom:-.08em; }
      .dc-hline { display:block; animation: dc-hline 1.1s cubic-bezier(.16,1,.3,1) both; }
      .dc-rise { animation: dc-rise 1s cubic-bezier(.16,1,.3,1) both; }
      .dc-shimmer { display:inline-block; background-size:220% 100%; animation: dc-shimmer 6s ease-in-out 1.6s infinite; }
      .dc-ping:after { content:""; position:absolute; inset:0; border-radius:9999px; background:#00D9FF; animation: dc-ping 2s cubic-bezier(0,0,.2,1) infinite; }
      .dc-shine:after { content:""; position:absolute; inset:0; background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%); transform:translateX(-120%); animation: dc-shine 3.8s ease-in-out 1.8s infinite; }
      .dc-stage { perspective: 1000px; }
      .dc-tilt { transform: rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); transform-style:preserve-3d; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
      .dc-pop { animation: dc-pop 1.4s cubic-bezier(.16,1,.3,1) .35s both, dc-float 7s ease-in-out 1.8s infinite; }
      .dc-chip { animation: dc-chip-in 1s cubic-bezier(.16,1,.3,1) both, dc-bob 6s ease-in-out infinite; }
      .dc-chip-a { animation-delay: 1s, 2s; }
      .dc-chip-b { animation-delay: 1.2s, 3s; }
      .dc-mouse { width:20px; height:32px; border:1.5px solid rgba(0,217,255,.55); border-radius:12px; display:flex; justify-content:center; padding-top:6px; }
      .dc-mouse-dot { width:3px; height:7px; border-radius:3px; background:#00D9FF; animation: dc-wheel 1.8s ease-in-out infinite; }
      .dc-card { overflow:hidden; } .dc-card:not(.absolute) { position:relative; }
      .dc-card:before { content:""; position:absolute; inset:0; pointer-events:none; opacity:0; transition:opacity .35s ease; background: radial-gradient(300px circle at var(--cx,50%) var(--cy,50%), rgba(0,217,255,.12), transparent 60%); }
      .dc-card:hover:before { opacity:1; }
      .dc-reveal { opacity:0; transform:translateY(28px); filter:blur(6px); transition: opacity .9s cubic-bezier(.16,1,.3,1) var(--dc-delay,0ms), transform .9s cubic-bezier(.16,1,.3,1) var(--dc-delay,0ms), filter .9s ease var(--dc-delay,0ms); }
      .dc-reveal.is-in { opacity:1; transform:none; filter:none; }
      .dc-card.dc-reveal.is-in:hover { transform:translateY(-7px); }
      @keyframes dc-hline { from{transform:translateY(105%) rotate(2deg); opacity:0} to{transform:none; opacity:1} }
      @keyframes dc-rise { from{opacity:0; transform:translateY(22px); filter:blur(6px)} to{opacity:1; transform:none; filter:none} }
      @keyframes dc-shimmer { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
      @keyframes dc-ping { 75%,100%{transform:scale(2.6); opacity:0} }
      @keyframes dc-shine { 0%{transform:translateX(-120%)} 35%,100%{transform:translateX(120%)} }
      @keyframes dc-pop { from{opacity:0; transform:scale(.6) translateY(30px); filter:blur(14px)} to{opacity:1; transform:none; filter:none} }
      @keyframes dc-chip-in { from{opacity:0; transform:translateY(18px) scale(.92)} to{opacity:1; transform:none} }
      @keyframes dc-bob { 0%,100%{translate:0 0} 50%{translate:0 -10px} }
      @keyframes dc-wheel { 0%{transform:translateY(0); opacity:1} 70%{transform:translateY(10px); opacity:0} 100%{opacity:0} }
      @keyframes dc-grid { to{background-position:0 58px, 58px 0} }
      @keyframes dc-aurora { 0%,100%{transform:translate(0,0) scale(1); opacity:.7} 50%{transform:translate(-40px,30px) scale(1.15); opacity:1} }
      @media (prefers-reduced-motion:reduce) { .dc-reveal { opacity:1; transform:none; filter:none; } .dc-tilt { transform:none; } }

      /* ---- Deck ---- */
      .dc-deck-card { transform-origin: 50% 90%; will-change: transform; transition: border-color .35s ease, background .35s ease, box-shadow .35s ease; backface-visibility:hidden; }
      .dc-deck-card[data-active="1"] { border-color: rgba(0,217,255,.45); box-shadow: 0 30px 90px -20px rgba(0,80,255,.45); }
      .dc-deck-dot { transition: width .3s ease, background .3s ease; }
      .dc-deck-dot[data-on="1"] { width: 20px; background: #00D9FF; }
      .dc-deck-glow { opacity: calc(.4 + var(--deck-p, 0) * .6); }
      [data-static] { height:auto !important; }
      [data-static] > div { position:static; height:auto; }
      [data-static] .dc-deck-stage { display:grid; gap:12px; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); padding-block:40px 80px; }
      [data-static] .dc-deck-card { position:relative; width:auto; }
      /* ---- Tabs / ecosystem ---- */
      .dc-tab-pill { background: linear-gradient(135deg,#075BFF,#792BFF); box-shadow: 0 8px 30px -6px rgba(7,91,255,.6); transition: inset-inline-start .5s cubic-bezier(.65,0,.35,1); }
      .dc-pop-in { animation: dc-pop-card .7s cubic-bezier(.16,1,.3,1) both; }
      @keyframes dc-pop-card { from{opacity:0; transform:translateY(24px) scale(.96) rotateX(8deg); filter:blur(6px)} to{opacity:1; transform:none; filter:none} }
      /* ---- CTAs ---- */
      .dc-shine { isolation:isolate; }
      .dc-shine:after { z-index:1; pointer-events:none; }
      [data-magnetic] { transition: translate .35s cubic-bezier(.2,.8,.2,1), transform .25s ease, box-shadow .25s ease; }
      .dc-cta-glow { box-shadow: 0 0 0 0 rgba(0,217,255,.5), 0 12px 40px -8px rgba(7,91,255,.7); animation: dc-cta-pulse 2.6s ease-out infinite; }
      .dc-cta-glow:hover { box-shadow: 0 0 0 6px rgba(0,217,255,.12), 0 18px 50px -6px rgba(121,43,255,.8); }
      @keyframes dc-cta-pulse { 0%{box-shadow:0 0 0 0 rgba(0,217,255,.45), 0 12px 40px -8px rgba(7,91,255,.7)} 70%,100%{box-shadow:0 0 0 14px rgba(0,217,255,0), 0 12px 40px -8px rgba(7,91,255,.7)} }
      /* ---- Join card: running border ---- */
      .dc-border-run:after { content:""; position:absolute; inset:0; border-radius:inherit; padding:1px; pointer-events:none; z-index:2;
        background: conic-gradient(from var(--dc-a,0deg), transparent 0 70%, #00D9FF 80%, #792BFF 90%, transparent 100%);
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: dc-border-spin 6s linear infinite; }
      @property --dc-a { syntax:'<angle>'; inherits:false; initial-value:0deg; }
      @keyframes dc-border-spin { to{ --dc-a:360deg } }
      .dc-net { -webkit-mask-image: radial-gradient(ellipse 60% 80% at 20% 50%, #000 40%, transparent 85%); mask-image: radial-gradient(ellipse 60% 80% at 20% 50%, #000 40%, transparent 85%); opacity:.9; }
      .dc-wave-mask { -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent); mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent); }
      .dc-bg-canvas { width:100% !important; height:100% !important; display:block; opacity:0; }
      .dc-steps-fill { transform: scaleY(0); transition: transform .15s linear; }
      /* ---- Footer ---- */
      .dc-flink { position:relative; transition: color .25s ease; }
      .dc-flink:after { content:""; position:absolute; right:0; bottom:-3px; height:1px; width:100%; background:linear-gradient(90deg,#792BFF,#00D9FF); transform:scaleX(0); transform-origin:right; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
      .dc-flink:hover { color:#fff; } .dc-flink:hover:after { transform:scaleX(1); }
      .dc-footer-word { font-size: clamp(3rem, 14vw, 13rem); margin-bottom:-.12em; background: linear-gradient(180deg, rgba(120,140,255,.22), rgba(120,140,255,0) 85%); -webkit-background-clip:text; background-clip:text; color:transparent; }
      .dc-footer-glow { animation: dc-aurora 14s ease-in-out infinite; }
      /* ---- Mobile performance ---- */
      @media (max-width: 767px) {
        .dc-aurora, .dc-pulse { animation: none; }
        [class*="blur-[130px]"], [class*="blur-[110px]"] { filter: blur(70px) !important; }
        .dc-grid-move { animation: none; }
        .dc-card:hover { transform:none; }
        .backdrop-blur-xl { -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
      }
      @media (hover: none) { .dc-spotlight { display:none; } }
      @media (prefers-reduced-motion:reduce) { .dc-cta-glow, .dc-border-run:after { animation:none; } .dc-steps-fill { transform:none; } }

      /* ---- Sticky header ---- */
      .dc-header-bar { transition: padding .4s cubic-bezier(.2,.8,.2,1), background-color .4s ease, box-shadow .4s ease, border-color .4s ease, max-width .5s cubic-bezier(.2,.8,.2,1); }
      .dc-header[data-scrolled="1"] .dc-header-bar { max-width: 72rem; box-shadow: 0 18px 50px -18px rgba(0,0,0,.7); border-color: rgba(85,140,255,.22); }
      .dc-header-logo { transition: transform .4s ease, height .4s ease, width .4s ease; }
      .dc-header[data-scrolled="1"] .dc-header-logo { transform: rotate(-8deg) scale(.92); }
      .dc-navlink { position:relative; }
      .dc-navlink:hover { background: rgba(255,255,255,.05); }
      /* ---- Burger ---- */
      .dc-burger span { position:absolute; height:2px; width:18px; border-radius:2px; background: currentColor; transition: transform .45s cubic-bezier(.7,0,.2,1), opacity .25s ease, width .35s ease; }
      .dc-burger span:nth-child(1) { transform: translateY(-6px); }
      .dc-burger span:nth-child(2) { width:12px; transform: translateX(-3px); }
      .dc-burger span:nth-child(3) { transform: translateY(6px); }
      .dc-burger[data-open="1"] span:nth-child(1) { transform: rotate(45deg); }
      .dc-burger[data-open="1"] span:nth-child(2) { opacity:0; transform: translateX(10px); }
      .dc-burger[data-open="1"] span:nth-child(3) { transform: rotate(-45deg); }
      /* ---- Mobile menu ---- */
      .dc-menu { visibility:hidden; pointer-events:none; transition: visibility 0s .6s; }
      .dc-menu[data-open="1"] { visibility:visible; pointer-events:auto; transition: none; }
      .dc-menu-bg { clip-path: circle(0% at calc(100% - 2.5rem) 2.6rem); transition: clip-path .65s cubic-bezier(.7,0,.2,1); }
      [dir="rtl"] .dc-menu-bg, .dc-menu[dir="rtl"] .dc-menu-bg { clip-path: circle(0% at 2.6rem 2.6rem); }
      .dc-menu[data-open="1"] .dc-menu-bg { clip-path: circle(150% at 2.6rem 2.6rem); }
      .dc-menu-orb { opacity:0; transition: opacity .6s ease .2s; } .dc-menu[data-open="1"] .dc-menu-orb { opacity:1; }
      .dc-menu-item { opacity:0; transform: translateY(26px); filter: blur(6px); transition: opacity .5s ease, transform .6s cubic-bezier(.16,1,.3,1), filter .5s ease; }
      .dc-menu[data-open="1"] .dc-menu-item { opacity:1; transform:none; filter:none; }
      /* ---- Theme switch ---- */
      .dc-sky { background: linear-gradient(135deg,#0b1340,#251060); box-shadow: inset 0 2px 6px rgba(0,0,0,.6), 0 0 0 1px rgba(120,140,255,.25); transition: background .7s ease, box-shadow .7s ease; }
      .dc-sky[data-state="light"] { background: linear-gradient(135deg,#5ec6ff,#9ad8ff); box-shadow: inset 0 2px 6px rgba(0,60,140,.35), 0 0 0 1px rgba(0,120,255,.25); }
      .dc-sky:hover .dc-orb { box-shadow: 0 0 18px 4px rgba(255,255,255,.25); }
      .dc-sky:focus-visible { outline: 2px solid #00D9FF; outline-offset: 3px; }
      .dc-sky-stars { position:absolute; inset:0; background-image: radial-gradient(1px 1px at 20% 30%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 38% 70%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 55% 25%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 12% 65%, #cfe 50%, transparent 51%), radial-gradient(1px 1px at 46% 48%, #fff 50%, transparent 51%); transition: transform .7s cubic-bezier(.7,0,.2,1), opacity .5s ease; animation: dc-twinkle 3s ease-in-out infinite; }
      .dc-sky[data-state="light"] .dc-sky-stars { transform: translateY(-120%); opacity:0; }
      @keyframes dc-twinkle { 50% { opacity:.55 } }
      .dc-sky-cloud { position:absolute; height:9px; border-radius:9px; background:#fff; transform: translateY(150%); opacity:0; transition: transform .7s cubic-bezier(.16,1,.3,1) .1s, opacity .5s ease .1s; }
      .dc-sky-cloud:before { content:""; position:absolute; width:10px; height:10px; border-radius:50%; background:#fff; top:-5px; left:4px; }
      .dc-sky-cloud-1 { width:22px; left:10px; bottom:6px; } .dc-sky-cloud-2 { width:16px; left:24px; bottom:14px; opacity:0; transform: translateY(200%); }
      .dc-sky[data-state="light"] .dc-sky-cloud { transform:none; opacity:.95; }
      .dc-sky[data-state="light"] .dc-sky-cloud-2 { opacity:.7; }
      .dc-orb { position:absolute; top:4px; left:4px; width:28px; height:28px; border-radius:50%; background: radial-gradient(circle at 35% 35%, #fbfbff, #c9cde6 70%); box-shadow: 0 0 12px 2px rgba(200,210,255,.35); transform: translateX(32px) rotate(0deg); transition: transform .75s cubic-bezier(.68,-.35,.27,1.35), background .6s ease, box-shadow .6s ease; overflow:hidden; }
      .dc-sky[data-state="light"] .dc-orb { transform: translateX(0) rotate(-180deg); background: radial-gradient(circle at 35% 35%, #fff6b0, #ffb300 75%); box-shadow: 0 0 0 4px rgba(255,214,90,.25), 0 0 0 8px rgba(255,214,90,.12), 0 0 20px 4px rgba(255,190,0,.6); }
      .dc-orb-crater { position:absolute; border-radius:50%; background: rgba(120,128,170,.45); box-shadow: inset 1px 1px 2px rgba(0,0,0,.25); transition: opacity .4s ease, transform .6s ease; }
      .dc-orb-crater-1 { width:8px; height:8px; top:6px; left:13px; } .dc-orb-crater-2 { width:5px; height:5px; top:16px; left:6px; } .dc-orb-crater-3 { width:4px; height:4px; top:18px; left:17px; }
      .dc-sky[data-state="light"] .dc-orb-crater { opacity:0; transform: scale(.2); }
      ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
      ::view-transition-new(root) { z-index: 9999; } ::view-transition-old(root) { z-index: 1; }
      html:not(.dc-theme-switching) .dc-site * { }
      /* ---- About marquee ---- */
      .dc-about-word { font-size: clamp(3.5rem, 11vw, 9rem); color: transparent; -webkit-text-stroke: 1px rgba(120,150,255,.13); }
      .dc-about-soft { color: rgba(120,140,255,.05); -webkit-text-stroke: 0; font-size: clamp(2.2rem, 6vw, 5rem); letter-spacing:-.02em; }
      .dc-about-star { -webkit-text-stroke:0; color: rgba(0,217,255,.14); font-size:.4em; vertical-align: middle; }
      .dc-about-track { animation: dc-marq 60s linear infinite; will-change: transform; }
      .dc-about-rev { animation-name: dc-marq-rev; }
      @keyframes dc-marq { to { transform: translateX(-100%); } }
      @keyframes dc-marq-rev { from { transform: translateX(-100%); } to { transform: translateX(0); } }
      .dc-about-marquee { mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent); }
      @media (prefers-reduced-motion:reduce) { .dc-about-track, .dc-sky-stars { animation:none; } }

      /* ---- Direction & language ---- */
      [dir="ltr"] .dc-flip { transform: scaleX(-1); }
      .dc-menu[dir="ltr"] .dc-menu-bg { clip-path: circle(0% at calc(100% - 2.6rem) 2.6rem); }
      .dc-menu[dir="ltr"][data-open="1"] .dc-menu-bg { clip-path: circle(150% at calc(100% - 2.6rem) 2.6rem); }
      [dir="ltr"] .dc-flink:after { right:auto; left:0; transform-origin:left; }
      [dir="ltr"] .dc-progress { transform-origin:left; }
      [dir="ltr"] .dc-site h1, [dir="ltr"] .dc-site h2 { letter-spacing:-.025em; }
      [dir="ltr"] .dc-site h1 { line-height:1.15; }
      [dir="ltr"] .dc-site h2 { line-height:1.25; }
      [lang^="ps"] .dc-site, .dc-site[lang^="ps"] { word-spacing: .02em; }
      .dc-lang-pop { opacity:0; visibility:hidden; transform: translateY(-8px) scale(.96); transform-origin: top; transition: opacity .25s ease, transform .35s cubic-bezier(.16,1,.3,1), visibility 0s .35s; }
      .dc-lang-pop[data-open="1"] { opacity:1; visibility:visible; transform:none; transition: opacity .25s ease, transform .35s cubic-bezier(.16,1,.3,1); }
      .dc-lang-opt { opacity:0; transform: translateY(-4px); }
      .dc-lang-pop[data-open="1"] .dc-lang-opt { opacity:1; transform:none; }
      .dc-lang-btn:hover .dc-globe { transform: rotate(180deg); }
      .dc-globe { transition: transform .8s cubic-bezier(.2,.8,.2,1); }
      html { scroll-behavior:smooth; }
      @media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation-duration:.01ms !important; animation-iteration-count:1 !important; scroll-behavior:auto !important; transition-duration:.01ms !important; } }
    `}</style>
  );
}
