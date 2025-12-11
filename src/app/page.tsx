import Hero from "@/components/Hero";
import WhySmartSell from "@/components/WhySmartSell";
import Features from "@/components/Features";
import Marketplace from "@/components/Marketplace";
import BuyerExperience from "@/components/BuyerExperience";
import Education from "@/components/Education";
import ServiceNetwork from "@/components/ServiceNetwork";
import ForecastingTools from "@/components/ForecastingTools";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Hero />
      <WhySmartSell />
      <BuyerExperience />
      <Features />
      <Education />
      {/* <ServiceNetwork />
      <ForecastingTools />
      <HowItWorks /> */}
      <Footer />
    </>
  );
}
