import { Icon } from "@/components/icon";
const navItems = [
  ["درباره ما", "/#about"],
  ["نگرش ما", "/#principles"],
  ["اکوسیستم", "/#ecosystem"],
  ["روش ساخت", "/#approach"],
  ["ایده‌ها", "/ideas"],
];

export function SiteHeader() {
  return (
    <header className="relative z-30 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-10">
      <div className="flex items-center justify-between rounded-2xl border border-white/[.09] bg-[#0b0b16]/75 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-5">
        <a href="/" className="flex items-center gap-3" aria-label="Dari Community - خانه">
          <img src="/dari-community-logo.webp" alt="Dari Community" className="h-10 w-10 object-contain" />
          <span className="text-sm font-extrabold tracking-tight sm:text-base" dir="ltr">Dari Community</span>
        </a>
        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="text-xs font-semibold text-[#A5A5BC] transition hover:text-white">{label}</a>
          ))}
        </nav>
        <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer"
          className="dc-button dc-shine relative overflow-hidden inline-flex items-center gap-2 rounded-xl border border-[#287dff]/40 bg-[#075BFF]/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-[#075BFF]/20">
          <span>گیت‌هاب</span><Icon name="arrow-up-right" />
        </a>
      </div>
      <nav aria-label="ناوبری موبایل" className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} className="shrink-0 rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-[11px] text-[#B7B7CC]">{label}</a>
        ))}
      </nav>
    </header>
  );
}
