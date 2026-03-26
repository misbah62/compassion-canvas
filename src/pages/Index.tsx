import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhoWeAre from "@/components/WhoWeAre";
import MissionVision from "@/components/MissionVision";
import WhatWeDo from "@/components/WhatWeDo";
import ImpactSection from "@/components/ImpactSection";
import ValuesSection from "@/components/ValuesSection";
import StrategySection from "@/components/StrategySection";
import StrategicGoalsSection from "@/components/StrategicGoalsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <WhoWeAre />
    <MissionVision />
    <WhatWeDo />
    <ImpactSection />
    <ValuesSection />
    <StrategySection />
    <StrategicGoalsSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
