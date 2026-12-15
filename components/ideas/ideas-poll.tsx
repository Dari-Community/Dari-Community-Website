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
      <div className="rounded-2xl border border-dashed border-white/15 bg-[#160B0D] p-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[.04] text-[#FB616D]">
          <Icon name="lightbulb" className="h-7 w-7" />
        </span>
        <p className="mt-5 text-sm font-bold">{t.ideas.emptyTitle}</p>
        <p className="mt-2 text-xs text-[#AA9297]">{t.ideas.emptyText}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#AA9297]">
        <span className="inline-flex items-center gap-2">
          <Icon name="lock" className="h-3.5 w-3.5 text-[#FB616D]" />
          {t.ideas.oneVote}
        </span>
        <span className="font-mono" dir="ltr">{total} VOTES · {ideas.length} IDEAS</span>
      </div>

      {message && (
        <p className={`mb-5 rounded-xl border px-4 py-3 text-xs font-bold ${message.ok ? "border-[#FF3B5C]/30 bg-[#FF3B5C]/[.08] text-[#fb737d]" : "border-[#ffa53b]/30 bg-[#ffa53b]/[.08] text-[#ffc77a]"}`}>
          {t.ideas.messages[message.code]}
        </p>
      )}

      <ol className="space-y-3">
        {ideas.map((idea, i) => {
          const percent = total ? Math.round((idea.votes / total) * 100) : 0;
          const isMine = votedId === idea.id || (message?.ok && activeId === idea.id);
          return (
            <li key={idea.id} className={`dc-card relative overflow-hidden rounded-2xl border bg-[#160B0D] p-5 sm:p-6 ${isMine ? "border-[#FF3B5C]/45" : "border-white/[.08]"}`}>
              <div className="absolute inset-y-0 start-0 bg-gradient-to-l from-[#C8102E]/15 to-[#7D0A24]/10 transition-all duration-700" style={{ width: `${percent}%` }} />
              <div className="relative flex items-start gap-4">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border font-mono text-xs font-bold ${i === 0 && idea.votes > 0 ? "border-[#FF3B5C]/40 bg-[#FF3B5C]/10 text-[#FB616D]" : "border-white/10 bg-white/[.04] text-[#FC7E93]"}`}>
                  {i === 0 && idea.votes > 0 ? <Icon name="trophy" className="h-5 w-5" /> : String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-extrabold leading-7 sm:text-lg">{idea.title}</h3>
                  <p className="mt-1 text-[11px] font-bold text-[#FB606C]">{idea.purpose}</p>
                  <p className="mt-2 text-xs leading-7 text-[#AA9297]">{idea.description}</p>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => vote(idea.id)}
                    disabled={hasVoted || pending}
                    aria-label={`${t.ideas.voteFor}: ${idea.title}`}
                    className={`dc-button grid h-11 w-11 place-items-center rounded-xl border transition disabled:cursor-not-allowed ${isMine ? "border-[#FF3B5C]/50 bg-[#FF3B5C]/15 text-[#FB616D]" : "border-white/15 bg-white/[.04] text-white hover:border-[#FF3B5C]/50 disabled:opacity-40 disabled:hover:translate-y-0"}`}
                  >
                    {pending && activeId === idea.id ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : <Icon name={isMine ? "check" : "chevron-up"} className="h-5 w-5" />}
                  </button>
                  <span className="font-mono text-xs font-bold text-[#E5D6D9]">{idea.votes}</span>
                  <span className="font-mono text-[9px] text-[#8F777C]">{percent}%</span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
