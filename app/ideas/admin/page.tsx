import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { MotionStyles } from "@/components/motion-styles";
import { AdminIdeas, AdminLogin } from "@/components/ideas/admin-panel";
import { getRankedIdeas } from "@/lib/ideas";
import { isAdmin } from "./actions";

export const metadata: Metadata = {
  title: "مدیریت ایده‌ها | Dari Community",
  robots: { index: false, follow: false },
};

async function Admin() {
  if (!(await isAdmin())) return <AdminLogin />;
  return <AdminIdeas ideas={await getRankedIdeas()} />;
}

export default function AdminPage() {
  return (
    <main dir="rtl" lang="fa" className="dc-site min-h-screen bg-[#050509] text-[#F5F5FF]">
      <MotionStyles />
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="text-[10px] font-extrabold tracking-[.24em] text-[#51DFFF]" dir="ltr">ADMIN</p>
        <h1 className="mt-4 mb-10 text-3xl font-black">مدیریت ایده‌ها</h1>
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-white/[.03]" />}>
          <Admin />
        </Suspense>
      </section>
    </main>
  );
}
