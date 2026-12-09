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
      html { scroll-behavior:smooth; }
      @media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation-duration:.01ms !important; animation-iteration-count:1 !important; scroll-behavior:auto !important; transition-duration:.01ms !important; } }
    `}</style>
  );
}
