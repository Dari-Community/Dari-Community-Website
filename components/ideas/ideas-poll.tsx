"use client";

import { useState, useTransition } from "react";
import { voteForIdea } from "@/app/ideas/actions";
import { Icon } from "@/components/icon";
import { useI18n } from "@/components/i18n-provider";
import type { MessageCode } from "@/dictionaries/fa";
import { getFingerprint, getLocalToken } from "./fingerprint";
import type { Idea } from "@/lib/ideas";

export function IdeasPoll({ ideas, votedId }: { ideas: Idea[]; votedId: string | null }) {
  const { t } = useI18n();
  const [pending, startTransition] = useTransition();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; code: MessageCode } | null>(null);

  const total = ideas.reduce((sum, idea) => sum + idea.votes, 0);
  const hasVoted = Boolean(votedId) || message?.ok === true;

  function vote(id: string) {
    setActiveId(id);
    startTransition(async () => {
      const result = await voteForIdea(id, await getFingerprint(), getLocalToken());
      setMessage({ ok: result.ok, code: result.code });
    });
  }

  if (!ideas.length) {
    return (
      <div className="rounded-2xl border border-dashed border-(--line) bg-(--surface) p-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-(--line) bg-(--chip) text-(--accent)">
          <Icon name="lightbulb" className="h-7 w-7" />
        </span>
        <p className="mt-5 text-sm font-bold">{t.ideas.emptyTitle}</p>
        <p className="mt-2 text-xs text-(--muted)">{t.ideas.emptyText}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-(--muted)">
        <span className="inline-flex items-center gap-2">
          <Icon name="lock" className="h-3.5 w-3.5 text-(--accent)" />
          {t.ideas.oneVote}
        </span>
        <span className="font-mono" dir="ltr">{total} VOTES · {ideas.length} IDEAS</span>
      </div>

      {message && (
        <p className={`mb-5 rounded-xl border px-4 py-3 text-xs font-bold ${message.ok ? "border-(--ok)/30 bg-(--ok)/10 text-(--ok)" : "border-(--err)/30 bg-(--err)/10 text-(--err)"}`}>
          {t.ideas.messages[message.code]}
        </p>
      )}

      <ol className="space-y-3">
        {ideas.map((idea, i) => {
          const percent = total ? Math.round((idea.votes / total) * 100) : 0;
          const isMine = votedId === idea.id || (message?.ok && activeId === idea.id);
          return (
            <li key={idea.id} className={`lc-card relative overflow-hidden rounded-2xl border bg-(--surface) p-5 sm:p-6 ${isMine ? "border-(--ruby)/45" : "border-(--line)"}`}>
              <div className="absolute inset-y-0 start-0 bg-linear-to-l from-(--ruby)/15 to-(--ruby-deep)/10 transition-all duration-700" style={{ width: `${percent}%` }} />
              <div className="relative flex items-start gap-4">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border font-mono text-xs font-bold ${i === 0 && idea.votes > 0 ? "border-(--ruby)/40 bg-(--ruby)/10 text-(--accent)" : "border-(--line) bg-(--chip) text-(--accent)"}`}>
                  {i === 0 && idea.votes > 0 ? <Icon name="trophy" className="h-5 w-5" /> : String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-extrabold leading-7 sm:text-lg">{idea.title}</h3>
                  <p className="mt-1 text-[11px] font-bold text-(--accent)">{idea.purpose}</p>
                  <p className="mt-2 text-xs leading-7 text-(--muted)">{idea.description}</p>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => vote(idea.id)}
                    disabled={hasVoted || pending}
                    aria-label={`${t.ideas.voteFor}: ${idea.title}`}
                    className={`grid h-11 w-11 place-items-center rounded-xl border transition disabled:cursor-not-allowed ${isMine ? "border-(--ruby)/50 bg-(--ruby)/15 text-(--accent)" : "border-(--line) bg-(--chip) text-(--text) hover:border-(--ruby)/50 disabled:opacity-40 disabled:hover:translate-y-0"}`}
                  >
                    {pending && activeId === idea.id ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : <Icon name={isMine ? "check" : "chevron-up"} className="h-5 w-5" />}
                  </button>
                  <span className="font-mono text-xs font-bold text-(--text)">{idea.votes}</span>
                  <span className="font-mono text-[9px] text-(--faint)">{percent}%</span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
