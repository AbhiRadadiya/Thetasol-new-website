import React, { useEffect, useState } from "react";
import ZImage from "../../../../public/static/images/Vector 1.svg";
import Image from "next/image";
import CommonButton from "@/components/common/CommonButton";
import getClassNames from "@/components/common/getClassName";
import { BgColor, CaseStudy } from "@/types/CaseStudies.type";

interface CallToActionSectionProps {
  caseStudy: CaseStudy;
  bgColor: BgColor;
}

const CallToActionSection: React.FC<CallToActionSectionProps> = ({
  caseStudy,
  bgColor,
}) => {
  const gradientStyle = {
    background: `linear-gradient(180deg, ${caseStudy?.gradientColor} -53.65%, rgba(182, 175, 245, 0) 100%)`,
  };

  return (
    <div className="relative">
      <div
        style={gradientStyle}
        className={`container rounded-[30px] shadow-[4px_4px_0px_0px_#000000] md:rounded-[72px] border border-secondary text-black py-10 md:py-[60px] mb-[60px] md:mb-[102px] text-center flex flex-col items-center`}
      >
        <div className="max-w-3xl mx-4 sm:mx-6 lg:mx-8 mb-8 md:mb-11">
          <h2 className="text-2xl md:text-[48px] leading-normal font-medium font-brockmann">
            {caseStudy?.callToAction?.title}
          </h2>
          <p className="text-base md:text-lg leading-[38px]">
            {caseStudy?.callToAction?.description}
          </p>
        </div>
        <div>
          <CommonButton
            title={caseStudy?.callToAction?.buttonText as string}
            color="white"
            className={`hover:${bgColor.primary} !important hover:text-white`}
          />
        </div>
      </div>
      <div className="absolute left-0 top-[185px] hidden lg:block">
        <Image src={ZImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default CallToActionSection;
