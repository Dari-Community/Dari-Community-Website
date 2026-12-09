"use server";

import { cookies, headers } from "next/headers";
import { refresh } from "next/cache";
import { addIdea, canSubmitIdea, castVote } from "@/lib/ideas";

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

export type FormState = { ok: boolean; message: string };

export async function submitIdea(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();
  const purpose = String(formData.get("purpose") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (title.length < 3 || title.length > 80) return { ok: false, message: "عنوان باید بین ۳ تا ۸۰ حرف باشد." };
  if (purpose.length < 5 || purpose.length > 160) return { ok: false, message: "هدف اصلی باید بین ۵ تا ۱۶۰ حرف باشد." };
  if (description.length < 10 || description.length > 800) return { ok: false, message: "توضیحات باید بین ۱۰ تا ۸۰۰ حرف باشد." };

  const device = await getDeviceId();
  if (!(await canSubmitIdea(device))) return { ok: false, message: "امروز به اندازه کافی ایده ثبت کرده‌اید. فردا دوباره امتحان کنید." };

  await addIdea({ id: crypto.randomUUID().slice(0, 12), title, purpose, description, createdAt: Date.now() });
  refresh();
  return { ok: true, message: "ایده شما ثبت شد و به نظرسنجی اضافه شد." };
}

export async function voteForIdea(ideaId: string, fingerprint: string, localToken: string): Promise<FormState> {
  if (!ideaId || fingerprint.length < 16 || localToken.length < 16) return { ok: false, message: "درخواست نامعتبر است." };

  const result = await castVote(ideaId, { device: await getDeviceId(), fingerprint, local: localToken, ip: await getIp() });
  refresh();

  if (result === "OK") return { ok: true, message: "رأی شما ثبت شد. سپاس!" };
  if (result === "ALREADY") return { ok: false, message: "شما قبلاً رأی داده‌اید. هر نفر فقط یک رأی دارد." };
  if (result === "NETWORK_LIMIT") return { ok: false, message: "از این شبکه رأی‌های زیادی ثبت شده است." };
  return { ok: false, message: "این ایده پیدا نشد." };
}
