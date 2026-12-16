import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedCompanies } from "@/components/sections/TrustedCompanies";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { OperationsSection } from "@/components/sections/OperationsSection";
import { ConnectedWorkspace } from "@/components/sections/ConnectedWorkspace";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { GrowthSection } from "@/components/sections/GrowthSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustedCompanies />
        <FeaturesSection />
        <OperationsSection />
        <ConnectedWorkspace />
        <WorkflowSection />
        <OverviewSection />
        <GrowthSection />
        <PricingSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
