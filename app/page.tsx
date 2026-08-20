import GlassHero from "@/components/glass-hero";
import AboutSection from "@/components/about-section";
import WorkSection from "@/components/work-section";
import ProcessSection from "@/components/process-section";
import ExperimentsSection from "@/components/experiments-section";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <main>
      <GlassHero />
      <AboutSection />
      <WorkSection />
      <ProcessSection />
      <ExperimentsSection />
      <SiteFooter />
    </main>
  );
}
