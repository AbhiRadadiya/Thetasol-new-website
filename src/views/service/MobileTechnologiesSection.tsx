"use client";

import React from "react";
import PizzaIcon from "../../../public/static/images/Vector 3.svg";
import ZigZagIcon from "../../../public/static/images/Vector 10.svg";
import Image from "next/image";
import CommonButton from "../../components/common/CommonButton";
import { SERVICE_TECHNOLOGIES, TECHNOLOGIES } from "../../utils";

const MobileTechnologiesSection = ({ serviceId }: { serviceId: number }) => {
  const serviceTech = SERVICE_TECHNOLOGIES?.find(
    (service) => service?.serviceId === serviceId
  );
  const filteredTechs = TECHNOLOGIES.filter((tech) =>
    serviceTech?.technologies?.includes(tech.name)
  );

  return (
    <div className="relative">
      <div className="bg-secondary container rounded-[40px] px-6 py-9 md:py-[60px] md:px-[70px] flex flex-col items-center justify-center mb-[60px] md:mb-[190px] px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-11 text-white">
          <h2 className="text-[28px] md:text-xl font-medium font-brockmann ">
            {serviceTech?.title}
          </h2>
          <p className="text-[14px] md:text-lg pt-4">
            {serviceTech?.description}
          </p>
        </div>
        <div className="gap-5 mb-10 flex justify-center flex-wrap">
          {filteredTechs.map((tech, i) => (
            <div
              key={i}
              className="py-3 bg-[#FAF8F2] rounded-xl flex items-center justify-center border border-dark w-[46%] md:w-[150px] h-[80px]"
            >
              {tech.icon}
            </div>
          ))}
        </div>
        <div>
          <CommonButton title="Schedule a Developer Interview" />
        </div>
      </div>
      <div className="absolute bottom-[-116px] left-0 rotate-[-90deg] hidden lg:block">
        <Image src={PizzaIcon} alt="" loading="lazy" />
      </div>
      <div className="absolute bottom-[-204px] right-0 hidden lg:block">
        <Image src={ZigZagIcon} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default MobileTechnologiesSection;
