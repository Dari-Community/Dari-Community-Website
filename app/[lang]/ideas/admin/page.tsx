import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { MotionStyles } from "@/components/motion-styles";
import { AdminIdeas, AdminLogin } from "@/components/ideas/admin-panel";
import { getRankedIdeas } from "@/lib/ideas";
import { isAdmin } from "@/app/ideas/admin/actions";
import { getDictionary } from "@/dictionaries";
import { hasLocale, localeMeta } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/ideas/admin">): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(hasLocale(lang) ? lang : "fa");
  return { title: t.meta.adminTitle, robots: { index: false, follow: false } };
}

async function Admin() {
  if (!(await isAdmin())) return <AdminLogin />;
  return <AdminIdeas ideas={await getRankedIdeas()} />;
}

export default async function AdminPage({ params }: PageProps<"/[lang]/ideas/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const { dir, htmlLang } = localeMeta[lang];
  return (
    <main dir={dir} lang={htmlLang} className="dc-site min-h-screen bg-[#050509] text-[#F5F5FF]">
      <MotionStyles />
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="text-[10px] font-extrabold tracking-[.24em] text-[#51DFFF]" dir="ltr">ADMIN</p>
        <h1 className="mt-4 mb-10 text-3xl font-black">{t.ideas.admin.title}</h1>
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-white/[.03]" />}>
          <Admin />
        </Suspense>
      </section>
    </main>
  );
}
