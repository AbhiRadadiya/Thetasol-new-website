"use client";

import React, { useEffect, useState } from "react";
import RightArrowIcon from "../../../../public/static/images/RightArrow.svg";
import Image from "next/image";
import { BgColor, CaseStudy } from "@/types/CaseStudies.type";

interface SubStep {
  title: string;
  description?: string;
}

interface Step {
  stepTitle: string;
  stepValue: SubStep[];
}

interface ServiceWeOfferSectionProps {
  caseStudy: CaseStudy;
  bgColor: BgColor;
}

const ServiceWeOfferSection: React.FC<ServiceWeOfferSectionProps> = ({
  caseStudy,
  bgColor,
}) => {
  const [steps, setSteps] = useState<Step[]>([]);
  const [selectedStep, setSelectedStep] = useState<string>("");
  const [subSteps, setSubSteps] = useState<SubStep[]>([]);

  useEffect(() => {
    const steps = caseStudy ? caseStudy.tabSectionSteps : [];
    setSteps(steps);
    if (steps?.length > 0) {
      setSelectedStep(steps[0]?.stepTitle);
    }
  }, [caseStudy]);

  useEffect(() => {
    if (selectedStep) {
      const selectedStepData = steps.find(
        (step) => step.stepTitle === selectedStep
      );
      setSubSteps(selectedStepData ? selectedStepData.stepValue : []);
    }
  }, [selectedStep, steps]);

  return (
    <div className="container xl:px-[200px] text-secondary text-center mb-[60px] md:mb-[100px] max-sm:px-0 px-8">
      <div className="mt-10 md:mt-11 shadow-[4px_8px_10px_0px_#00000014] grid grid-cols-1 md:grid-cols-12 rounded-xl">
        <div
          className={`col-span-1 md:col-span-3 ${bgColor.secondary} md:p-5 lg:p-[50px] md:rounded-l-xl md:rounded-tr-[0px] 
        p-5 flex md:flex-col overflow-x-auto items-start gap-4 rounded-t-xl`}
        >
          {steps.map((step, i) => (
            <button
              key={i}
              className={`py-2 px-4 md:py-4 md:px-6 rounded-lg md:rounded-xl text-nowrap hover:bg-secondary 
                hover:text-white transition-all ease-in-out duration-500 text-base sm:text-lg capitalize ${
                  step.stepTitle === selectedStep
                    ? "bg-secondary text-white"
                    : `${bgColor.secondary} text-secondary`
                }`}
              onClick={() => setSelectedStep(step.stepTitle)}
            >
              {step.stepTitle}
            </button>
          ))}
        </div>
        <div className="col-span-1 md:col-span-9 bg-white px-6 py-9 rounded-b-xl md:p-14 text-start md:rounded-e-xl">
          <div className="flex flex-col gap-4 sm:gap-5 md:gap-3">
            {subSteps.map((subStep, i) => (
              <div key={i}>
                <div
                  className={`flex gap-3 ${
                    subStep.description ? "items-center" : "items-baseline"
                  } text-[14px] md:text-lg font-semibold`}
                >
                  <Image
                    src={RightArrowIcon}
                    alt=""
                    loading="lazy"
                    className="w-4 sm:w-5 md:w-6"
                  />
                  {subStep.title}
                </div>
                {subStep.description && (
                  <p className="pl-[36px]">{subStep.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceWeOfferSection;
