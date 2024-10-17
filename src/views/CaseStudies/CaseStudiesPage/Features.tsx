import { BgColor, CaseStudy } from "@/types/CaseStudies.type";
import React, { useState } from "react";

interface FeaturesProps {
  caseStudy: CaseStudy;
  bgColor: BgColor;
}

const Features: React.FC<FeaturesProps> = ({ caseStudy, bgColor }) => {
  const [activeTab, setActiveTab] = useState(caseStudy?.features?.[0]); // Default active tab

  // Handle tab click
  const handleTabClick = (tab: any) => {
    setActiveTab(tab); // Switch to clicked tab
  };

  return (
    <>
      <div
        className={`w-full !pt-[60px] max-md:!pt-[50px] text-secondary mb-[100px]`}
      >
        <div className="flex flex-col gap-[40px]">
          <div className="flex flex-col gap-[8px] px-[24px]">
            <h2 className="uppercase text-center text-[28px] md:text-[48px] font-black font-brockmann leading-[150%]">
            {caseStudy.featuresSection.title}
            </h2>
            <p className="!text-[18px] !leading-[150%] !tracking-[0.36px] text-center text-base font-normal leading-[150%]">
              {caseStudy.featuresSection.description}
            </p>
          </div>
          <div>
            <div className="px-[24px] flex justify-center gap-[8px] overflow-x-scroll no-scrollbar mx-auto w-full">
              {caseStudy?.features?.map((tab) => (
                <div key={tab.id} className="min-w-fit">
                  <button
                    type="button"
                    onClick={() => handleTabClick(tab)}
                    className={`mb-[40px] transition-all ease-in-out duration-500 border-2 border-secondary rounded-lg md:rounded-xl text-[18px] font-bold tracking-[0.36px] px-[20px] py-[14px] uppercase min-w-fit 
        ${
          activeTab?.id === tab.id
            ? `${bgColor.primary} text-white`
            : `${bgColor.hoverPrimary} `
        }
        hover:${bgColor.primary} hover:text-white transition-all`}
                  >
                    {tab.label}
                  </button>
                </div>
              ))}
            </div>
            <div className="px-[24px] flex flex-col gap-[24px] max-w-[790px] mx-auto">
              {activeTab?.content.map((val: any, i) => (
                <p
                  className="!text-[18px] !leading-[28px] !tracking-[0.36px]"
                  key={i}
                >
                  <span className="!font-bold">{val.title}: </span>
                  <span>{val.description}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Features;
