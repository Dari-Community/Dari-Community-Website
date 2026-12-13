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

export default function HomePage() {
  return (
    <main dir="rtl" lang="fa" className="dc-site min-h-screen overflow-x-clip bg-[#050509] text-[#F5F5FF] selection:bg-cyan-300 selection:text-[#050509]">
      <MotionStyles />
      <MotionEnhancer />
      <SiteHeader />
      <Hero />
      <About />
      <Principles />
      <Ecosystem />
      <BuildApproach />
      <JoinCommunity />
      <SiteFooter />
    </main>
  );
}
