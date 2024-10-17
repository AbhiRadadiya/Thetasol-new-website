import React from "react";
import CommonButton from "../../components/common/CommonButton";
import SnakeImage from "../../../public/static/images/Vector 6.svg";
import Image from "next/image";
import IndustriesSlider from "../../components/common/IndustriesSlider";

const IndustriesSection = () => {
  return (
    <div className="relative">
      <div className="container text-secondary mb-[64px] md:mb-[100px] text-center px-4">
        <div>
          <h2 className="text-black font-medium mb-3 md:mb-4 text-[28px] md:text-xl font-brockmann">
            Industries We Serve
          </h2>
          <p className="text-[14px] md:text-lg">
            We understand the unique challenges and <br />
            expectations of your sector and its audience.
          </p>
        </div>
        <div className="my-6 md:my-8 md:my-12">
          <IndustriesSlider />
        </div>
        <div className="flex justify-center mt-8 md:mt-11">
          <CommonButton title="Talk to Our Industry Expert" />
        </div>
      </div>
      <div className="hidden md:block absolute right-0 top-[-80px]">
        <Image src={SnakeImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default IndustriesSection;
