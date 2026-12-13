"use server";

import { cookies, headers } from "next/headers";
import { refresh } from "next/cache";
import { addIdea, canSubmitIdea, castVote } from "@/lib/ideas";
import type { MessageCode } from "@/dictionaries/fa";

const DEVICE_COOKIE = "dc_device";

async function getDeviceId() {
  const store = await cookies();
  let id = store.get(DEVICE_COOKIE)?.value;
  if (!id) {
    id = crypto.randomUUID();
    store.set(DEVICE_COOKIE, id, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 * 2 });
  }
  return id;
}

async function getIp() {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export type FormState = { ok: boolean; code: MessageCode };

export async function submitIdea(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();
  const purpose = String(formData.get("purpose") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (title.length < 3 || title.length > 80) return { ok: false, code: "titleLength" };
  if (purpose.length < 5 || purpose.length > 160) return { ok: false, code: "purposeLength" };
  if (description.length < 10 || description.length > 800) return { ok: false, code: "descriptionLength" };

  const device = await getDeviceId();
  if (!(await canSubmitIdea(device))) return { ok: false, code: "dailyLimit" };

  await addIdea({ id: crypto.randomUUID().slice(0, 12), title, purpose, description, createdAt: Date.now() });
  refresh();
  return { ok: true, code: "submitted" };
}

export async function voteForIdea(ideaId: string, fingerprint: string, localToken: string): Promise<FormState> {
  if (!ideaId || fingerprint.length < 16 || localToken.length < 16) return { ok: false, code: "invalid" };

  const result = await castVote(ideaId, { device: await getDeviceId(), fingerprint, local: localToken, ip: await getIp() });
  refresh();

  if (result === "OK") return { ok: true, code: "voted" };
  if (result === "ALREADY") return { ok: false, code: "already" };
  if (result === "NETWORK_LIMIT") return { ok: false, code: "networkLimit" };
  return { ok: false, code: "notFound" };
}
