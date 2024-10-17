"use client";

import React, { useEffect, useState } from "react";

import CallToActionSection from "@/views/CaseStudies/CaseStudiesPage/CallToActionSection";
import ConclusionSection from "@/views/CaseStudies/CaseStudiesPage/ConclusionSection";
import Features from "@/views/CaseStudies/CaseStudiesPage/Features";
import HeroSection from "@/views/CaseStudies/CaseStudiesPage/HeroSection";
import ProjectSummary from "@/views/CaseStudies/CaseStudiesPage/ProjectSummary";
import TabStepSection from "@/views/CaseStudies/CaseStudiesPage/TabStepSection";
import TechStackSection from "@/views/CaseStudies/CaseStudiesPage/TechStackSection";
import SolutionSection from "@/views/CaseStudies/CaseStudiesPage/SolutionSection";
import getClassNames from "@/components/common/getClassName";
import FrequentlyAskedQuestionSection from "@/components/common/FrequentlyAskedQuestionSection";
import StructureSchemaLoad from "@/components/common/StructureSchemaLoad";
import { getCaseStudiesSchemas } from "@/schemas/caseStudies.pageUrl.schema";
import SimilarCaseStudies from "./SimilarCaseStudies";
import { BgColor, CaseStudy } from "@/types/CaseStudies.type";
import CaseStudySkeleton from "@/components/common/skeletons/CaseStudySkeleton";

const Page = ({ params }: { params: { slug: string } }) => {
  const [bgColor, setBgColor] = useState<BgColor>({
    primary: "",
    secondary: "",
  });
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    fetchCaseStudy();
  }, [params.slug]);

  // fetch case studies data
  const fetchCaseStudy = async () => {
    try {
      const response = await fetch(`/api/case-study/${params.slug}`);
      const { data } = await response.json();
      setCaseStudy(data);
      const { bg } = getClassNames(
        data?.configVariable ? data?.configVariable : "default"
      );
      setBgColor(bg);
    } catch (error) {}
  };

  if (!caseStudy) return <CaseStudySkeleton />;

  return (
    <>
      {caseStudy.schemaName && (
        <StructureSchemaLoad
          schemas={getCaseStudiesSchemas(params.slug, caseStudy.schemaName)}
        />
      )}
      <HeroSection caseStudy={caseStudy} bgColor={bgColor} />
      <ProjectSummary caseStudy={caseStudy} />
      <TabStepSection caseStudy={caseStudy} bgColor={bgColor} />
      <Features caseStudy={caseStudy} bgColor={bgColor} />
      {/* <StepSection /> */}
      <SolutionSection caseStudy={caseStudy} />
      <TechStackSection caseStudy={caseStudy} bgColor={bgColor} />
      <CallToActionSection caseStudy={caseStudy} bgColor={bgColor} />
      <FrequentlyAskedQuestionSection faqs={caseStudy.faqSection as Faqs[]} />
      <ConclusionSection caseStudy={caseStudy} />
      <SimilarCaseStudies caseStudy={caseStudy} />
    </>
  );
};

export default Page;
