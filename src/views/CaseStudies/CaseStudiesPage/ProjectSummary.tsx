"use client";

import { CaseStudy } from "@/types/CaseStudies.type";
import React from "react";

const ProjectSummary = ({ caseStudy }: { caseStudy: CaseStudy }) => {
  return (
    <>
      <div className="container text-secondary px-6 md:px-8 !py-[100px] max-md:!py-[50px] flex flex-col gap-[16px] max-md:gap-[12px]">
        <h2
          className="font-brockmann !text-[48px] public-sans-bold !tracking-[0.96px] 
        !leading-[150%] max-[991px]:!text-[40px] max-md:!text-[28px] text-5xl font-black leading-[150%] max-md:text-[28px]"
        >
          Project overview
        </h2>
        <p className="!leading-[38px] !text-[18px]  text-base font-normal">
          {caseStudy?.projectSummary}
        </p>
      </div>
    </>
  );
};

export default ProjectSummary;
