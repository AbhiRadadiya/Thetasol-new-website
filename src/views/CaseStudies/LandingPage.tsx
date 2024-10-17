"use client";
import React, { Suspense } from "react";
import StructureSchemaLoad from "@/components/common/StructureSchemaLoad";
import { getCaseStudiesLandingPageSchema } from "@/schemas/caseStudies.schema";
import MainHeroSection from "@/components/common/MainHeroSection";
import SnakeImage from "@/components/common/SnakeImage";
import MoreCaseStudies from "@/components/common/MoreCaseStudies";

const LandingPage = () => {
  return (
    <div className="md:mb-[100px] mb-[60px]">
      <StructureSchemaLoad schemas={getCaseStudiesLandingPageSchema()} />
      {/* <section className="bg-emerald-200">
        <div className="container flex items-center justify-center md:py-28 pt-[60px] px-6 md:px-8"> */}
      <MainHeroSection className="bg-emerald-200">
        <div className="text-center md:p-8 p-5">
          <h1 className="md:leading-[6rem] md:text-xXl text-black font-medium mb-4 font-brockmann text-[30px] leading-tight">
            Crafting Excellence In Every Product
          </h1>
          <p className="md:text-lg text-dark font-normal text-[14px]">
            Optimise operations, create MVPs, and launch apps with our custom
            software solutions.
          </p>
        </div>
      </MainHeroSection>

      <SnakeImage />
      {/* </div>
      </section> */}
      <MoreCaseStudies
        isLimit={false}
        title="Our Work"
        subTitle="Custom tailored solutions we built for our clients to achieve their
              unique business goals."
      />
    </div>
  );
};

export default LandingPage;
