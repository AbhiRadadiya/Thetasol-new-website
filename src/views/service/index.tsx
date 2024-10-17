"use client";

import React from "react";
import StructureSchemaLoad from "@/components/common/StructureSchemaLoad";
import { FAQsSchema, serviceSchemas } from "@/schemas/service.schema";
import HeroSection from "@/views/service/HeroSection";
import AppDevelopmentSection from "@/views/service/AppDevelopmentSection";
import MobileTechnologiesSection from "@/views/service/MobileTechnologiesSection";
import DevelopmentJourneySection from "@/views/service/DevelopmentJourneySection";
import HireMobileDeveloperSection from "@/views/service/HireMobileDeveloperSection";
import { FAQS, SERVICES } from "@/utils";
import FrequentlyAskedQuestionSection from "@/components/common/FrequentlyAskedQuestionSection";
import SnakeImage from "@/components/common/SnakeImage";
import MoreCaseStudies from "@/components/common/MoreCaseStudies";

const Page = ({ params }: { params: { slug: string } }) => {
  const serviceId = SERVICES.find((service) => service.slug === params.slug)
    ?.serviceId as number;

  const mainFaqs = FAQS.find((service) => service.serviceId === serviceId);

  return (
    <>
      <StructureSchemaLoad schemas={serviceSchemas(mainFaqs?.faqs as Faqs[])} />
      <HeroSection serviceId={serviceId} />
      <SnakeImage />
      <AppDevelopmentSection serviceId={serviceId} />
      <MobileTechnologiesSection serviceId={serviceId} />
      <DevelopmentJourneySection serviceId={serviceId} />
      <MoreCaseStudies title="Case Studies" />
      {/* <PerformanceExpertiseSection serviceId={serviceId} /> */}
      <HireMobileDeveloperSection serviceId={serviceId} />
      <FrequentlyAskedQuestionSection faqs={mainFaqs?.faqs as Faqs[]} />
    </>
  );
};

export default Page;
