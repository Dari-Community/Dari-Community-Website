"use client";

import { useActionState } from "react";
import { submitIdea, type FormState } from "@/app/ideas/actions";
import { Icon } from "@/components/icon";
import { useI18n } from "@/components/i18n-provider";

const field = "mt-2 w-full rounded-xl border border-white/10 bg-[#110709]/70 px-4 py-3 text-sm text-white placeholder:text-[#755F63] outline-none transition focus:border-[#FF3B5C]/50 focus:bg-[#180B0D]";

export function IdeaForm() {
  const { t } = useI18n();
  const f = t.ideas.form;
  const [state, action, pending] = useActionState<FormState | null, FormData>(submitIdea, null);

  return (
    <form action={action} className="space-y-5">
      <label className="block">
        <span className="text-xs font-bold text-[#E5D6D9]">{f.title}</span>
        <input name="title" required minLength={3} maxLength={80} placeholder={f.titlePh} className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-bold text-[#E5D6D9]">{f.purpose}</span>
        <input name="purpose" required minLength={5} maxLength={160} placeholder={f.purposePh} className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-bold text-[#E5D6D9]">{f.description}</span>
        <textarea name="description" required minLength={10} maxLength={800} rows={5} placeholder={f.descriptionPh} className={`${field} resize-y leading-8`} />
      </label>

      {state && (
        <p className={`rounded-xl border px-4 py-3 text-xs font-bold ${state.ok ? "border-[#FF3B5C]/30 bg-[#FF3B5C]/[.08] text-[#fb737d]" : "border-[#ffa53b]/30 bg-[#ffa53b]/[.08] text-[#ffc77a]"}`}>
          {t.ideas.messages[state.code]}
        </p>
      )}

      <button type="submit" disabled={pending} className="dc-button inline-flex items-center gap-3 rounded-xl bg-gradient-to-l from-[#C8102E] to-[#7D0A24] px-6 py-3.5 text-sm font-extrabold text-white disabled:opacity-60">
        {pending ? f.submitting : f.submit} <Icon name="arrow-left" className="dc-flip h-4 w-4" />
      </button>
    </form>
  );
}
