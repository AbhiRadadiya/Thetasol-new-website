"use client";

import Image from "next/image";
import React from "react";
import SnakeImage from "../../../public/static/images/Vector 5.svg";
import { SERVICES_JOURNEY } from "../../utils";

const DevelopmentJourneySection = ({ serviceId }: { serviceId: number }) => {
  const service = SERVICES_JOURNEY?.find(
    (service) => service?.serviceId === serviceId
  );

  return (
    <div className="container flex flex-col items-center justify-center text-secondary px-6 md:px-8">
      <div className="flex flex-col justify-center items-center text-center mb-10 md:mb-[60px]">
        <h2 className="text-[28px] md:text-xl font-medium text-black font-brockmann max-w-4xl">
          {service?.serviceName}
        </h2>
        <p className="text-base md:text-lg pt-4 max-w-3xl">
          {service?.journeyHeadline}
        </p>
      </div>
      <div className="flex flex-col items-center justify-start w-full">
        {service?.steps.map((step, i) => (
          <div
            className="flex flex-col w-full sticky top-40 max-md:top-28 bg-[#FAF8F2]"
            key={i}
          >
            <div className="flex flex-row justify-center w-full overflow-y-auto pt-5">
              <div
                className={`${
                  i === service?.steps?.length - 1
                    ? "border-b-4 rounded-[24px]"
                    : "false"
                } flex flex-row max-md:flex-col max-md:justify-start max-md:items-start justify-center 
                items-center w-full px-[40px] py-[60px] max-sm:p-6 rounded-tl-[24px] rounded-tr-[24px] border-gray-900 
                border-t-4 border-l-4 border-r-4 border-solid bg-[#FAF8F2]`}
              >
                <div className="flex flex-col items-start justify-start text-left grow shrink-0 max-lg:shrink max-md:!w-full gap-4 md:gap-8">
                  <div className="flex gap-3 items-center">
                    <span className="text-[20px] md:text-[30px] font-black text-sky">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <h3 className="text-[20px] md:text-[30px] font-medium leading-[42px] max-sm:leading-[30px] tracking-[0.56px] max-sm:tracking-[0.4px]">
                      {step.title}
                    </h3>
                  </div>
                  <div>
                    <p className="text-[14px] md:text-base tracking-[0.5px]">
                      {step.subHeadline}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 md:gap-2.5">
                    {step.points.map((point, index) => (
                      <div className="flex gap-2 items-center" key={index}>
                        <span>•</span>
                        <p className="text-[14px] md:text-base">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 md:pt-0">
                  <Image
                    alt=""
                    loading="lazy"
                    src={step.image}
                    className="w-[100px] h-[100px] md:w-[150px] md:h-[150px]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="my-[32px] md:my-[52px]">
        <Image src={SnakeImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default DevelopmentJourneySection;
