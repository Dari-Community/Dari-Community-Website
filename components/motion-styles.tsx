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
      .dc-card { position:relative; overflow:hidden; }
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
      html { scroll-behavior:smooth; }
      @media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation-duration:.01ms !important; animation-iteration-count:1 !important; scroll-behavior:auto !important; transition-duration:.01ms !important; } }
    `}</style>
  );
}
