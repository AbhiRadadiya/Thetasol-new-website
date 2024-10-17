import React from "react";
import CommonButton from "../../components/common/CommonButton";
import DevelopmentProcess from "../../components/common/DevelopmentProcess";

const DevelopmentProcessSection = () => {
  return (
    <div className="bg-secondary rounded-[24px] md:rounded-[72px] text-white py-6 md:py-[60px] mb-[60px] md:mb-[102px] px-6 md:p-0">
      <div className="container">
        <div className="flex flex-col items-center justify-center text-center gap-4">
          <h2 className="text-[28px] md:text-xl font-medium font-brockmann">
            Our Development Process
          </h2>
          <p className="text-[14px] md:text-lg max-w-full md:max-w-3xl">
            At Theta Solutions, we believe in a collaborative and iterative
            approach to software development, ensuring that each project is
            tailored to your unique needs and goals. Our process is designed to
            turn your ideas into impactful digital solutions, with continuous
            refinement and improvement at every stage.
          </p>
        </div>
        <div className="mt-6 md:mt-11 px-2">
          <DevelopmentProcess />
        </div>
        <div className="mt-6 md:mt-11 flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10">
          <CommonButton
            title="Discover Our Approach"
            color="white"
            bg="darkBlue"
            className="w-full md:w-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default DevelopmentProcessSection;
