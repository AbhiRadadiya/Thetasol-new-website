import HeroSection from "../views/home/HeroSection";
import AboutThetaSolSection from "../views/home/AboutThetaSolSection";
import ClientExperienceSection from "../views/home/ClientExperienceSection";
import ServiceWeOfferSection from "../views/home/ServiceWeOfferSection";
// import IndustriesSection from "../views/home/IndustriesSection";
import TechnologiesSection from "../views/home/TechnologiesSection";
import OurClientSection from "../views/home/OurClientSection";
import DevelopmentProcessSection from "../views/home/DevelopmentProcessSection";
import StructureSchemaLoad from "../components/common/StructureSchemaLoad";
import EngagementModalSection from "@/views/home/EngagementModalSection";
import {
  localBusiness,
  organization,
  creativeWorkSeries,
  webSite,
} from "../schemas/home.schema";
import SuccessStoriesSection from "@/views/home/SuccessStoriesSection";
import SnakeImage from "@/components/common/SnakeImage";

export default function Home() {
  return (
    <>
      <StructureSchemaLoad
        schemas={{
          localBusiness,
          organization,
          creativeWorkSeries,
          webSite,
        }}
      />
      <HeroSection />
      <SnakeImage />
      <AboutThetaSolSection />
      <SuccessStoriesSection />
      <ServiceWeOfferSection />
      <TechnologiesSection />
      <ClientExperienceSection />
      {/* <IndustriesSection /> */}
      <OurClientSection />
      <DevelopmentProcessSection />
      <EngagementModalSection />
    </>
  );
}
