"use client";

import React, { useEffect, useState } from "react";
import RightArrowIcon from "../../../public/static/images/RightArrow.svg";
import HalfCircleImage from "../../../public/static/images/HalfCircle.svg";
import Image from "next/image";
import CommonButton from "../../components/common/CommonButton";
import { SERVICES } from "../../utils";
import { useRouter } from "next/navigation";

const ServiceWeOfferSection = () => {
  const router = useRouter();
  const [serviceId, setServiceId] = useState(1);
  const [selectServices, setSelectServices] = useState(Object);
  const [subServices, setSubServices] = useState<SubServices[]>([]);

  useEffect(() => {
    // Selected Service
    const selectedServices = SERVICES.find(
      (service) => service.serviceId === serviceId
    );

    if (selectedServices) {
      setSelectServices(selectedServices);
      setSubServices(selectedServices.subServicesSection.subServices);
    }
  }, [serviceId]);

  return (
    <div className="relative">
      <div className="container mx-auto text-secondary text-center mb-[60px] md:mb-[100px] max-sm:px-0 px-8">
        <div className="flex flex-col justify-center items-center ">
          <h2 className="text-[28px] md:text-xl font-medium text-black font-brockmann">
            Services We Offer
          </h2>
          <p className="text-[14px] md:text-lg pt-4 max-w-xl mx-auto">
            Our Portfolio showcases our expertise in various domains, from web
            development to mobile application development services.
          </p>
        </div>

        <div className="mt-10 md:mt-11 shadow-[4px_8px_10px_0px_#00000014] grid grid-cols-1 xl:grid-cols-12 rounded-xl">
          <div className="col-span-1 md:col-span-4 bg-accent md:p-5 xl:p-[58px] md:rounded-l-xl md:rounded-tr-[0px] p-5 flex xl:flex-col overflow-x-auto md:items-start items-center gap-4 rounded-t-xl">
            {SERVICES?.map((service) => (
              <button
                key={service.serviceId}
                className={`py-2 px-4 md:py-4 md:px-6 rounded-lg md:rounded-xl text-nowrap hover:bg-secondary 
                  hover:text-white transition-all ease-in-out duration-500 text-base sm:text-lg ${
                    service.serviceId === serviceId
                      ? "bg-secondary text-white"
                      : "bg-accent text-secondary"
                  }`}
                onClick={() => setServiceId(service.serviceId)}
              >
                {service?.service}
              </button>
            ))}
          </div>
          <div className="col-span-1 md:col-span-8 bg-white px-6 py-9 rounded-b-xl md:p-14 text-start md:rounded-e-xl">
            <h3 className="pb-6 md:pb-9 font-medium text-3xl text-[26px] md:text-5xl font-brockmann">
              {selectServices.service}
            </h3>
            <p className="text-[14px] md:text-base">
              {selectServices.headline}
            </p>
            <div className="my-6 md:mt-9 md:mb-9 flex flex-col gap-4 sm:gap-5 md:gap-6">
              {subServices.map((service, i) => (
                <div
                  key={i}
                  className="flex gap-3 items-center text-[14px] md:text-lg"
                >
                  <Image
                    src={RightArrowIcon}
                    alt=""
                    loading="lazy"
                    className="w-4 sm:w-5 md:w-6"
                  />
                  {service.title}
                </div>
              ))}
            </div>
            <CommonButton
              title="Get More Info"
              color="white"
              onClick={() => router.push(`services/${selectServices.slug}`)}
            />
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-[-20px] sm:bottom-[-30px] md:bottom-56 hidden md:block">
        <Image src={HalfCircleImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default ServiceWeOfferSection;
