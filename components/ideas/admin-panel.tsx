"use client";

import { useActionState, useTransition } from "react";
import { adminLogin, adminLogout, removeIdea } from "@/app/ideas/admin/actions";
import type { Idea } from "@/lib/ideas";
import { useI18n } from "@/components/i18n-provider";

export function AdminLogin() {
  const { t } = useI18n();
  const a = t.ideas.admin;
  const [error, action, pending] = useActionState(adminLogin, null);
  return (
    <form action={action} className="mx-auto max-w-md space-y-4 rounded-2xl border border-white/10 bg-[#070711]/60 p-6 backdrop-blur-xl sm:p-8">
      <label className="block">
        <span className="text-xs font-bold text-[#D6D6E5]">{a.key}</span>
        <input name="key" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-white/10 bg-[#070711]/70 px-4 py-3 text-sm text-white outline-none focus:border-[#00D9FF]/50" dir="ltr" />
      </label>
      {error && <p className="text-xs font-bold text-[#ff9ab6]">{t.ideas.messages[error as keyof typeof t.ideas.messages] ?? error}</p>}
      <button disabled={pending} className="dc-button w-full rounded-xl bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-6 py-3 text-sm font-extrabold text-white disabled:opacity-60">
        {pending ? "..." : a.login}
      </button>
    </form>
  );
}

export function AdminIdeas({ ideas }: { ideas: Idea[] }) {
  const { t } = useI18n();
  const a = t.ideas.admin;
  const [pending, startTransition] = useTransition();

  function remove(idea: Idea) {
    if (!confirm(`«${idea.title}» ${a.confirm}`)) return;
    startTransition(async () => {
      await removeIdea(idea.id);
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#9292AA]">
        <span>{ideas.length} {a.count}</span>
        <button onClick={() => startTransition(() => adminLogout())} className="font-bold text-[#69DFFF] hover:text-white">{a.logout}</button>
      </div>
      {ideas.length === 0 && <p className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-xs text-[#9292AA]">{a.empty}</p>}
      {ideas.map((idea) => (
        <div key={idea.id} className="flex items-start gap-4 rounded-2xl border border-white/[.08] bg-[#0B0B16] p-5">
          <div className="min-w-0 flex-1">
            <h3 className="font-extrabold">{idea.title}</h3>
            <p className="mt-1 text-[11px] font-bold text-[#63DFFF]">{idea.purpose}</p>
            <p className="mt-2 text-xs leading-7 text-[#9292AA]">{idea.description}</p>
            <p className="mt-2 font-mono text-[10px] text-[#77778F]" dir="ltr">{idea.votes} votes</p>
          </div>
          <button onClick={() => remove(idea)} disabled={pending} className="shrink-0 rounded-xl border border-[#ff5c8a]/30 bg-[#ff5c8a]/10 px-4 py-2 text-xs font-bold text-[#ff9ab6] transition hover:bg-[#ff5c8a]/20 disabled:opacity-50">
            {a.remove}
          </button>
        </div>
      ))}
    </div>
  );
}
