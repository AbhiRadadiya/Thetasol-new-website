import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CaseStudy, Solution } from "@/types/CaseStudies.type";
import { CaseStudiesSolutionSectionType } from "@/types/enums";
import { CDN_URL } from "@/config";

const SolutionSection = ({ caseStudy }: { caseStudy: CaseStudy }) => {
  const [projectOverview, setProjectOverview] = useState<Solution[]>([]);
  const [calculateColumn, setCalculateColumn] = useState<number>();

  useEffect(() => {
    const mobileImagesLength = caseStudy?.solutions?.find(
      (val) => val.sectionType === CaseStudiesSolutionSectionType.MOBILE
    )?.images?.length as number;
    const getColumnCount = (mobileImagesLength: number) => {
      switch (true) {
        case mobileImagesLength === 1:
          return 1;
        case mobileImagesLength <= 3:
          return 2; // 1 column for 1-3 items
        case mobileImagesLength <= 6:
          return 3; // 2 columns for 4-6 items
        case mobileImagesLength <= 9:
          return 4; // 3 columns for 7-9 items
        default:
          return 4; // 4 columns for 10 or more items
      }
    };

    setCalculateColumn(getColumnCount(mobileImagesLength));
    setProjectOverview(caseStudy?.solutions as []);
  }, [calculateColumn]);

  return (
    <div className="container text-secondary mb-[60px] md:mb-[100px] px-6 md:px-8">
      {projectOverview.map((val, i) => (
        <div key={i} className="mt-[60px] md:mt-100px]">
          <div className="flex flex-col justify-center items-center text-center mb-8">
            <h2 className="text-[28px] md:text-[48px] font-black font-brockmann">
              {val.title}
            </h2>
            <p className="text-[14px] md:text-lg pt-4">{val.description}</p>
          </div>
          <div
            className={`md:grid 
              ${
                val.sectionType === CaseStudiesSolutionSectionType.MOBILE
                  ? "md:grid-cols-3" // 3 columns for mobile
                  : "md:grid-cols-2" // 2 columns for web
              }
               gap-10 max-md:gap-6 justify-items-center max-md:flex max-md:overflow-x-auto`}
          >
            {val.images?.map((item: string, i: number) => (
              <Image
                key={i}
                src={`${CDN_URL}/${item}`}
                loading="lazy"
                width={
                  val.sectionType === CaseStudiesSolutionSectionType.WEB
                    ? 1920
                    : 310
                }
                height={1080}
                className={`${
                  val.sectionType === CaseStudiesSolutionSectionType.WEB
                    ? "bg-[#333336] p-2 md:p-3 rounded-[20px] max-md:w-[80%] shadow-xl"
                    : "max-md:!h-[640px]"
                }`}
                alt={`Solution Image ${i + 1}`}
                // layout="responsive"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SolutionSection;
