import { Suspense } from "react";
import { CurrentYear } from "./current-year";
import { Icon } from "@/components/icon";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[.07] bg-[#07070D]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center gap-3">
          <img src="/dari-community-logo.webp" alt="" className="h-10 w-10 object-contain" />
          <div>
            <p className="text-sm font-extrabold" dir="ltr">Dari Community</p>
            <p className="mt-1 text-[10px] text-[#77778F]">بخشی از اینترنت برای دری‌زبان‌ها</p>
          </div>
        </div>
        <nav aria-label="پیوندهای پایانی" className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-[#9292AA]">
          <a href="/#about" className="hover:text-white">درباره ما</a>
          <a href="/#principles" className="hover:text-white">نگرش ما</a>
          <a href="/#projects" className="hover:text-white">پروژه‌ها</a>
          <a href="/#contribute" className="hover:text-white">مشارکت</a>
          <a href="/ideas" className="hover:text-white">ایده‌ها</a>
          <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">GitHub <Icon name="arrow-up-right" className="h-3 w-3" /></a>
        </nav>
        <p className="text-[10px] text-[#5F5F75]">© <Suspense fallback={null}><CurrentYear /></Suspense> Dari Community</p>
      </div>
    </footer>
  );
}
