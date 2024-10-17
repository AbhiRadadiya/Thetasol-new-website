"use client";

import React from "react";
import HalfCircleImage from "../../../public/static/images/HalfCircle.svg";
import Image from "next/image";
import { SERVICES } from "@/utils";
import AppDevImage from "../../../public/static/images/AppDev.svg";

const AppDevelopmentSection = ({ serviceId }: { serviceId: number }) => {
  const service = SERVICES?.find((service) => service?.serviceId === serviceId);

  return (
    <div className="relative">
      <div className="container text-secondary mb-[60px] md:mb-[100px] px-6 md:px-8">
        <div className="flex flex-col justify-center items-center text-center">
          <h2 className="text-[28px] md:text-xl font-medium font-brockmann">
            {service?.subServicesSection?.headline}
          </h2>
          <p className="text-[14px] md:text-lg pt-4">
            {service?.subServicesSection?.subHeadline}
          </p>
        </div>
        <div className="mt-6 md:mt-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service?.subServicesSection?.subServices.map((item, i) => (
            <div
              className="bg-white p-6 sm:p-8 shadow-md sm:shadow-lg rounded-xl hover:bg-accent transition-all ease-in-out duration-300"
              key={i}
            >
              {/* <div className="flex justify-start mb-4">
                <Image src={AppDevImage} alt="" loading="lazy" className="w-full max-w-[80px] h-auto" />
              </div> */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-3">
                {item.title}
              </h3>
              <p className="text-base tracking-[0.5px]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute right-0 top-[100px] hidden lg:block z-[-1]">
        <Image src={HalfCircleImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default AppDevelopmentSection;
