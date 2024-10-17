import React from "react";
import zImage from "../../../public/static/images/Vector 1.svg";
import round from "../../../public/static/images/Vector 2.svg";
// import square from "../../../public/static/images/Vector 3.svg";
import mImage from "../../../public/static/images/Vector 4.svg";
import snake from "../../../public/static/images/Vector 5.svg";

import Image from "next/image";
import CommonButton from "../../components/common/CommonButton";
import MainHeroSection from "@/components/common/MainHeroSection";

const HeroSection = () => {
  return (
    <>
      <MainHeroSection>
        <div className="text-center md:p-8 p-5">
          <div className="absolute top-[-58px] md:left-[-60px] left-[-20px]">
            <Image
              src={zImage}
              alt=""
              priority
              className="w-[71px] h-[119px] md:w-[100%] md:h-[100%]"
            />
          </div>
          {/* <div className="absolute md:top-[-60px] lg:top-[120px] right-5 top-[-15px]">
              <Image src={square} alt="" priority className="w-[44px] h-[41px] md:w-[100%] md:h-[100%]" />
            </div> */}
          <div className="absolute lg:right-[-50px] lg:right-0 right-0 bottom-0">
            <Image
              src={mImage}
              alt=""
              priority
              className="w-[74px] h-[38px] md:w-[100%] md:h-[100%]"
            />
          </div>
          <div className="absolute bottom-0 md:left-4 left-[-10px]">
            <Image
              src={round}
              alt=""
              priority
              className="w-[44px] h-[47px] md:w-[100%] md:h-[100%]"
            />
          </div>

          <h1 className="md:leading-[6rem] md:text-xXl text-black font-medium mb-4 font-brockmann text-[30px] leading-tight">
            Your Go-To Team for End-to-End Tech Solutions
          </h1>
          <p className="md:text-lg text-dark font-normal text-[14px]">
            Optimise operations, create MVPs, and launch apps with our custom
            software solutions.
          </p>
          <div className="md:mt-14 mt-11">
            <CommonButton title="Book a Free Consultation" />
          </div>
        </div>
      </MainHeroSection>
    </>
  );
};

export default HeroSection;
