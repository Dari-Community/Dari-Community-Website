import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Principles } from "@/components/principles";
import { Ecosystem } from "@/components/ecosystem";
import { JoinCommunity } from "@/components/join-community";
import { SiteFooter } from "@/components/site-footer";
import { getDictionary } from "@/dictionaries";
import { hasLocale, localeMeta } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const { dir, htmlLang } = localeMeta[lang];
  return (
    <main dir={dir} lang={htmlLang} className="min-h-screen overflow-x-clip bg-(--bg) text-(--text)">
      <SiteHeader />
      <Hero t={t} lang={lang} />
      <About t={t} />
      <Principles t={t} />
      <Ecosystem />
      <JoinCommunity t={t} />
      <SiteFooter t={t} lang={lang} />
    </main>
  );
}
