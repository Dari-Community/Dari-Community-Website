import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Principles } from "@/components/principles";
import { Projects } from "@/components/projects";
import { BuildApproach } from "@/components/build-approach";
import { JoinCommunity } from "@/components/join-community";
import { SiteFooter } from "@/components/site-footer";
import { MotionStyles } from "@/components/motion-styles";
import { NativeAd, BannerAd } from "@/components/ads";

export default function HomePage() {
  return (
    <main dir="rtl" lang="fa" className="dc-site min-h-screen overflow-hidden bg-[#050509] text-[#F5F5FF] selection:bg-cyan-300 selection:text-[#050509]">
      <MotionStyles />
      <SiteHeader />
      <Hero />
      <About />
      <Principles />
      <Projects />
      <NativeAd />
      <BuildApproach />
      <JoinCommunity />
      <BannerAd />
      <SiteFooter />
    </main>
  );
}
