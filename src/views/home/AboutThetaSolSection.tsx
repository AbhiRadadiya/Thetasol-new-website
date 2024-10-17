"use client";

import React from "react";
import AboutSectionImage from "../../../public/static/images/AboutSectionImage.svg";
import Image from "next/image";
import CommonButton from "../../components/common/CommonButton";
import { IMPACT } from "../../utils";
import { useRouter } from "next/navigation";

const AboutThetaSolSection = () => {
  const router = useRouter();

  return (
    <div className="text-black flex flex-col-reverse gap-8 md:flex-row container px-6 xl:p-8 mx-auto justify-between mt-7 mb-[60px] md:mb-[100px] xl:mb-24">
      <div className="w-full xl:w-3/6 mb-8 xl:mb-0">
        <h2 className="md:text-xl text-[26px] font-medium pb-4 xl:pb-9 font-brockmann">
          About the Theta Solutions
        </h2>
        <p className="max-w-full xl:max-w-xxl text-[16px] md:text-[20px] tracking-wide">
          At Theta Solutions, we craft custom software solutions that optimize
          operations and build MVPs to bring your ideas to life. Our focus is on
          enhancing efficiency and launching scalable web and mobile
          applications tailored to your business needs.
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-4 pt-4 md:pt-9 max-w-xl">
          {IMPACT.map((item, i) => (
            <div
              key={i}
              className="w-full md:max-w-[40%] border border-solid border-secondary p-3 rounded-md"
            >
              <span className="text-2xl sm:text-3xl lg:text-4xl text-sky ">
                {item.value}
              </span>
              <p className="text-base sm:text-lg mt-1 md:mt-[10px]">
                {item.title}
              </p>
            </div>
          ))}
        </div>
        <div className="pt-4 xl:pt-9">
          <CommonButton
            title="Know More About Us"
            onClick={() => router.push("/about-us")}
          />
        </div>
      </div>
      <div className="w-full xl:w-auto hidden md:block">
        <Image
          src={AboutSectionImage}
          alt=""
          loading="lazy"
          className="h-auto"
        />
      </div>
    </div>
  );
};

export default AboutThetaSolSection;
