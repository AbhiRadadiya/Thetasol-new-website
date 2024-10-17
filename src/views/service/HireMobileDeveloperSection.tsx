import React from "react";
import CommonButton from "../../components/common/CommonButton";
import ZImage from "../../../public/static/images/Vector 1.svg";
import Image from "next/image";
import { SERVICE_CTA } from "../../utils";

const HireMobileDeveloperSection = ({ serviceId }: { serviceId: number }) => {
  const service = SERVICE_CTA?.find(
    (service) => service?.serviceId === serviceId
  );

  return (
    <div className="relative">
      <div className="container bg-accent rounded-[30px] md:rounded-[72px] text-black py-10 md:py-[60px] mb-[60px] md:mb-[102px] border border-secondary text-center flex flex-col items-center">
        <div className="max-w-3xl mx-4 sm:mx-6 lg:mx-8 mb-8 md:mb-11">
          <h2 className="text-2xl md:text-[48px] leading-normal font-medium font-brockmann">
            {service?.questionHeadline}
          </h2>
        </div>
        <div>
          <CommonButton
            title={service?.buttonText as string}
            color="white"
            bg="darkBlue"
          />
        </div>
      </div>
      <div className="absolute left-0 top-[185px] hidden lg:block">
        <Image src={ZImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default HireMobileDeveloperSection;
