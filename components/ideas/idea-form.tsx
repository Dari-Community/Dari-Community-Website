"use client";

import { useActionState } from "react";
import { submitIdea, type FormState } from "@/app/ideas/actions";
import { Icon } from "@/components/icon";

const field = "mt-2 w-full rounded-xl border border-white/10 bg-[#070711]/70 px-4 py-3 text-sm text-white placeholder:text-[#5F5F75] outline-none transition focus:border-[#00D9FF]/50 focus:bg-[#0B0B18]";

export function IdeaForm() {
  const [state, action, pending] = useActionState<FormState | null, FormData>(submitIdea, null);

  return (
    <form action={action} className="space-y-5">
      <label className="block">
        <span className="text-xs font-bold text-[#D6D6E5]">عنوان ایده</span>
        <input name="title" required minLength={3} maxLength={80} placeholder="مثلاً: دیکشنری آنلاین دری" className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-bold text-[#D6D6E5]">هدف اصلی</span>
        <input name="purpose" required minLength={5} maxLength={160} placeholder="این ایده چه مشکلی را حل می‌کند؟" className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-bold text-[#D6D6E5]">توضیحات</span>
        <textarea name="description" required minLength={10} maxLength={800} rows={5} placeholder="ایده را کامل‌تر توضیح دهید؛ برای چه کسانی است و چطور کار می‌کند؟" className={`${field} resize-y leading-8`} />
      </label>

      {state && (
        <p className={`rounded-xl border px-4 py-3 text-xs font-bold ${state.ok ? "border-[#00D9FF]/30 bg-[#00D9FF]/[.08] text-[#7cecff]" : "border-[#ff5c8a]/30 bg-[#ff5c8a]/[.08] text-[#ff9ab6]"}`}>
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className="dc-button inline-flex items-center gap-3 rounded-xl bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-6 py-3.5 text-sm font-extrabold text-white disabled:opacity-60">
        {pending ? "در حال ثبت..." : "ثبت ایده"} <Icon name="arrow-left" />
      </button>
    </form>
  );
}
