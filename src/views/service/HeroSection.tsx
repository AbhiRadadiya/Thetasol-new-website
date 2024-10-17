"use client";

import React from "react";
import CommonButton from "../../components/common/CommonButton";
// import MobileAppImage from "../../../public/static/images/MobileApp.svg";
import MImage from "../../../public/static/images/Vector 8.svg";
import SImage from "../../../public/static/images/Vector 9.svg";
import HalfDonutImage from "../../../public/static/images/Vector 7.svg";
import Image from "next/image";
import { SERVICES } from "../../utils";
import MainHeroSection from "@/components/common/MainHeroSection";

const HeroSection = ({ serviceId }: { serviceId: number }) => {
  const service = SERVICES?.find((service) => service?.serviceId === serviceId);

  return (
    <MainHeroSection>
      <div className="w-full xl:mb-0 text-center p-5">
        <h1 className="text-[30px] md:text-xl xl:text-xXl font-medium font-brockmann">
          {service?.heroTitle}
        </h1>
        <p className="text-[14px] md:text-lg mt-6">
          {service?.heroDescription}
        </p>
        <div className="md:mt-11 mt-11">
          <CommonButton
            title={service?.ctaButtonText as string}
            className="md:w-auto w-full"
          />
        </div>
      </div>

      {/* <div className="w-full xl:w-auto">
            <Image src={MobileAppImage} alt="Mobile App Development" priority />
          </div> */}
      <div>
        <div className="absolute top-[-70px] left-[-20px] hidden lg:!block z-[-1]">
          <Image src={MImage} alt="Decorative Image" loading="lazy" />
        </div>
        <div className="absolute bottom-[-30px] left-0 hidden lg:!block z-[-1]">
          <Image src={HalfDonutImage} alt="Decorative Donut" loading="lazy" />
        </div>
        <div className="absolute right-0 bottom-[-30px] hidden lg:!block z-[-1]">
          <Image src={SImage} alt="Decorative S" loading="lazy" />
        </div>
      </div>
    </MainHeroSection>
  );
};

export default HeroSection;
