"use client";

import { CaseStudy, Conclusion } from "@/types/CaseStudies.type";
import React, { useEffect, useState } from "react";

const ConclusionSection = ({ caseStudy }: { caseStudy: CaseStudy }) => {
  const [conclusion, setConclusion] = useState<Conclusion>(Object);

  useEffect(() => {
    setConclusion(caseStudy?.conclusion);
  }, [caseStudy]);

  return (
    <>
      <div className="container !py-[60px] max-md:!py-[35px] text-secondary">
        <h2 className="font-brockmann tracking-[0.96px] text-center mx-auto w-[70%] max-md:w-full text-5xl font-black leading-[150%] max-md:text-[28px]">
          The conclusion
        </h2>
        <p className="tracking-[0.36px] text-center max-md:w-full mx-auto mb-20 max-md:mb-[30px] text-lg leading-[150%] max-md:text-base">
          {conclusion?.summary}
        </p>
        <div className="flex flex-col items-center gap-6 p-10 mx-auto max-md:p-5 max-md:items-start border border-solid border-secondary rounded-[24px] w-fit">
          <p className="max-md:text-[20px] max-md:text-left w-[664px] max-md:w-full !max-md:tracking-[0.4px] max-md:leading-[30px] tracking-[0.56px] text-center leading-[42px] text-[28px] font-medium leading-[150%] md:text-[26px] sm:text-2xl">
            {conclusion?.clientFeedback?.feedbackDescription}
          </p>
          <div className="flex flex-col items-center pt-[5px] ">
            {conclusion?.clientFeedback?.clientName && (
              <p className="tracking-[0.36px] text-lg font-bold leading-[150%]">
                {conclusion?.clientFeedback?.clientName}
              </p>
            )}
            {conclusion?.clientFeedback?.designation && (
              <p className="!text-[#454b53] tracking-[0.28px] text-center text-sm font-normal leading-[150%]">
                {conclusion?.clientFeedback?.designation}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ConclusionSection;
