"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import { deleteIdea, hash } from "@/lib/ideas";

const ADMIN_COOKIE = "dc_admin";

function sameKey(a: string, b: string) {
  const x = Buffer.from(hash(a));
  const y = Buffer.from(hash(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

/** True when the visitor's admin cookie matches the ADMIN_KEY env var. */
export async function isAdmin() {
  const key = process.env.ADMIN_KEY;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(key && token && sameKey(token, hash(key)));
}

export async function adminLogin(_prev: string | null, formData: FormData): Promise<string | null> {
  const key = process.env.ADMIN_KEY;
  const input = String(formData.get("key") ?? "");
  if (!key || !input || !sameKey(input, key)) return "wrongKey";

  (await cookies()).set(ADMIN_COOKIE, hash(key), { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 30 });
  refresh();
  return null;
}

export async function adminLogout() {
  const store = await cookies();
  store.delete({ name: ADMIN_COOKIE, path: "/" });
  store.delete({ name: ADMIN_COOKIE, path: "/ideas" });
  refresh();
}

export async function removeIdea(id: string) {
  if (!(await isAdmin())) return { ok: false };
  await deleteIdea(id);
  refresh();
  return { ok: true };
}
