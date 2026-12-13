import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Principles } from "@/components/principles";
import { Ecosystem } from "@/components/ecosystem";
import { BuildApproach } from "@/components/build-approach";
import { JoinCommunity } from "@/components/join-community";
import { SiteFooter } from "@/components/site-footer";
import { MotionStyles } from "@/components/motion-styles";
import { MotionEnhancer } from "@/components/motion-enhancer";
import { getDictionary } from "@/dictionaries";
import { hasLocale, localeMeta } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const { dir, htmlLang } = localeMeta[lang];
  return (
    <main dir={dir} lang={htmlLang} className="dc-site min-h-screen overflow-x-clip bg-[#050509] text-[#F5F5FF] selection:bg-cyan-300 selection:text-[#050509]">
      <MotionStyles />
      <MotionEnhancer />
      <SiteHeader />
      <Hero t={t} lang={lang} />
      <About t={t} />
      <Principles t={t} />
      <Ecosystem />
      <BuildApproach t={t} />
      <JoinCommunity t={t} />
      <SiteFooter t={t} lang={lang} />
    </main>
  );
}
