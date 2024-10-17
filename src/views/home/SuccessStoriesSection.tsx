"use client";
import React, { Suspense } from "react";
import Image from "next/image";
import CommonButton from "@/components/common/CommonButton";
import snake from "../../../public/static/images/Vector 5.svg";
import { useRouter } from "next/navigation";
import MoreCaseStudies from "@/components/common/MoreCaseStudies";

const SuccessStoriesSection = () => {
  const { push } = useRouter();

  return (
    <MoreCaseStudies
      title="Our Success Stories"
      subTitle="Here are some of our active portfolio’s most talked-about success
            stories"
      titleClassName="md:text-xl font-medium text-black"
    >
      <div className="text-center">
        <CommonButton
          title="View All Case Studies"
          onClick={() => push("/case-studies")}
        />
      </div>
      <div className="flex place-content-center mt-16 mb-2">
        <Image src={snake} alt="" priority className="h-[70px] md:h-[100%]" />
      </div>
    </MoreCaseStudies>
  );
};

export default SuccessStoriesSection;
