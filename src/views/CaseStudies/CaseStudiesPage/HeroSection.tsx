"use client";

import CommonButton from "@/components/common/CommonButton";
import MainHeroSection from "@/components/common/MainHeroSection";
import { BgColor, CaseStudy } from "@/types/CaseStudies.type";
import React from "react";

interface HeroSectionProps {
  caseStudy: CaseStudy;
  bgColor: BgColor;
}

const HeroSection: React.FC<HeroSectionProps> = ({ caseStudy, bgColor }) => {
  const gradientStyle = {
    background: `linear-gradient(180deg, ${caseStudy?.gradientColor} -53.65%, rgba(182, 175, 245, 0) 100%)`,
  };

  return (
    <div style={gradientStyle}>
      <MainHeroSection>
        <div className="flex gap-[50px] max-lg:gap-[30px] items-center max-md:flex-col">
          <div className="w-[60%] max-md:w-full">
            <div className="mb-8">
              <h1 className="m-0 font-black text-[52px] max-md:text-[32px] mb-5 font-brockmann">
                {caseStudy?.heroSection?.title}
              </h1>
              <p className="text-[18px] font-medium max-w-[700px]">
                {caseStudy?.heroSection?.description}
              </p>
            </div>
            <CommonButton
              title={caseStudy?.heroSection?.cta || "Build Similar Solution"}
              color="white"
              className={`${bgColor.hoverPrimary} !important hover:text-white`}
            />
          </div>
          <div
            className="w-[40%] max-md:w-full bg-white rounded-3xl p-8 max-lg:p-6 max-md:p-8
            border shadow-[4px_4px_0px_0px_#000000] border-solid border-secondary"
          >
            {caseStudy?.sideSection?.map((section, index) => (
              <div key={index} className="mb-9">
                <p className="text-[18px] font-medium tracking-[0.36px] mb-2">
                  {section.title}
                </p>
                <p className="text-[24px] font-bold tracking-[0.48px] max-md:text-[20px]">
                  {section.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MainHeroSection>
    </div>
  );
};

export default HeroSection;
