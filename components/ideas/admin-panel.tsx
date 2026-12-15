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
    <form action={action} className="mx-auto max-w-md space-y-4 rounded-2xl border border-(--line) bg-(--surface)/60 p-6 backdrop-blur-xl sm:p-8">
      <label className="block">
        <span className="text-xs font-bold text-(--text)">{a.key}</span>
        <input name="key" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-(--line) bg-(--surface)/70 px-4 py-3 text-sm text-(--text) outline-none focus:border-(--ruby)/50" dir="ltr" />
      </label>
      {error && <p className="text-xs font-bold text-(--err)">{t.ideas.messages[error as keyof typeof t.ideas.messages] ?? error}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-linear-to-l from-(--ruby) to-(--ruby-deep) px-6 py-3 text-sm font-extrabold text-white disabled:opacity-60">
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
      <div className="flex items-center justify-between text-xs text-(--muted)">
        <span>{ideas.length} {a.count}</span>
        <button onClick={() => startTransition(() => adminLogout())} className="font-bold text-(--accent) hover:text-(--accent)">{a.logout}</button>
      </div>
      {ideas.length === 0 && <p className="rounded-2xl border border-dashed border-(--line) p-8 text-center text-xs text-(--muted)">{a.empty}</p>}
      {ideas.map((idea) => (
        <div key={idea.id} className="flex items-start gap-4 rounded-2xl border border-(--line) bg-(--surface) p-5">
          <div className="min-w-0 flex-1">
            <h3 className="font-extrabold">{idea.title}</h3>
            <p className="mt-1 text-[11px] font-bold text-(--accent)">{idea.purpose}</p>
            <p className="mt-2 text-xs leading-7 text-(--muted)">{idea.description}</p>
            <p className="mt-2 font-mono text-[10px] text-(--faint)" dir="ltr">{idea.votes} votes</p>
          </div>
          <button onClick={() => remove(idea)} disabled={pending} className="shrink-0 rounded-xl border border-(--err)/30 bg-(--err)/10 px-4 py-2 text-xs font-bold text-(--err) transition hover:bg-(--err)/20 disabled:opacity-50">
            {a.remove}
          </button>
        </div>
      ))}
    </div>
  );
}
