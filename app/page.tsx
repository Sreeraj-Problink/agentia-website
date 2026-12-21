import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedCompanies } from "@/components/sections/TrustedCompanies";
import { FeaturesSection } from "@/components/sections/FeaturesSection";

const OperationsSection = dynamic(() =>
  import("@/components/sections/OperationsSection").then((m) => m.OperationsSection)
);
const ConnectedWorkspace = dynamic(() =>
  import("@/components/sections/ConnectedWorkspace").then((m) => m.ConnectedWorkspace)
);
const WorkflowSection = dynamic(() =>
  import("@/components/sections/WorkflowSection").then((m) => m.WorkflowSection)
);
const OverviewSection = dynamic(() =>
  import("@/components/sections/OverviewSection").then((m) => m.OverviewSection)
);
const GrowthSection = dynamic(() =>
  import("@/components/sections/GrowthSection").then((m) => m.GrowthSection)
);
const PricingSection = dynamic(() =>
  import("@/components/sections/PricingSection").then((m) => m.PricingSection)
);
const FinalCTA = dynamic(() =>
  import("@/components/sections/FinalCTA").then((m) => m.FinalCTA)
);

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
