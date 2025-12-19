import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navigation from "./components/first/Navigation";
import HeroSection from "./components/first/HeroSection";
import AgencyHero from "./components/secund/AgencyHero";
import FeaturesTeamSection from "./components/secund/FeaturesTeamSection";
import BrandJourneySection from "./components/secund/BrandJourneySection";
import BrandElevationServices from "./components/secund/BrandElevationServices";
import SuccessStoriesSection from "./components/third/SuccessStoriesSection";
import EventVideoBanner from "./components/third/EventVideoBanner";
import BrandTimeline from "./components/third/BrandTimeline";
import TestimonialsSection from "./components/third/TestimonialsSection";
import AwardsSection from "./components/fourth/AwardsSection";
import BlogInsightsSection from "./components/fourth/BlogInsightsSection";
import ResourceAuditSection from "./components/fourth/ResourceAuditSection";
import CTASection from "./components/fourth/CTASection";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div className="min-h-screen bg-black">
        <Navigation />
        <HeroSection />
        {/* // 2nd */}
        <AgencyHero></AgencyHero>
        <FeaturesTeamSection></FeaturesTeamSection>
        <BrandJourneySection></BrandJourneySection>
        <BrandElevationServices></BrandElevationServices>

        {/* // third */}
        <SuccessStoriesSection></SuccessStoriesSection>
        <EventVideoBanner></EventVideoBanner>
        <BrandTimeline></BrandTimeline>
        <TestimonialsSection></TestimonialsSection>

        {/* fourth */}
        <AwardsSection></AwardsSection>
        <BlogInsightsSection></BlogInsightsSection>
        <ResourceAuditSection></ResourceAuditSection>
        <CTASection></CTASection>

        {/* Footer */}
        <Footer></Footer>
      </div>
    </div>
  );
}

export default App;
