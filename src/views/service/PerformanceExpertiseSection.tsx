import Image from "next/image";
import React from "react";
import CommonButton from "../../components/common/CommonButton";
import PerformanceExpertise from "../../../public/static/images/PerformanceExpertise.svg";
import FullDonutImage from "../../../public/static/images/FullDonut.svg";
import { IMPACT } from "../../utils";

const PerformanceExpertiseSection = () => {
  return (
    <div className="relative">
      <div className="text-black flex flex-col lg:flex-row container justify-between mt-0 md:mt-5 mb-[60px] md:mb-[100px] px-6 md:px-0">
        <div className="flex-shrink-0 mb-8 xl:mb-0 xl:w-1/3">
          <Image src={PerformanceExpertise} alt="" loading="lazy" />
        </div>
        <div className="w-full md:w-3/6 flex flex-col gap-4 md:gap-9">
          <h2 className="text-3xl md:text-[48px] font-medium font-brockmann">
            Performance and Expertise Overview
          </h2>
          <p className="text-[14px] md:text-base max-w-xl">
            Over the years, we&apos;ve refined our technical skills to deliver
            tailored, competitive solutions that meet our clients&apos; specific
            needs. We focus on creating reliable, attractive, user-friendly,
            fast, scalable, and customized outcomes that exceed expectations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4">
            {IMPACT.map((item, i) => (
              <div key={i}>
                <span className="text-2xl sm:text-3xl lg:text-4xl text-sky mb-2.5">
                  {item.value}
                </span>
                <p className="text-base sm:text-lg">{item.title}</p>
              </div>
            ))}
          </div>
          <div>
            <CommonButton title="Start Your Project with Us" />
          </div>
        </div>
      </div>
      <div className="absolute right-[25px] bottom-[27px] hidden md:block">
        <Image src={FullDonutImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default PerformanceExpertiseSection;
