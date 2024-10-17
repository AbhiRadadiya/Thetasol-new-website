"use client";

import React, { useState, useMemo } from "react";
import CommonButton from "../../../components/common/CommonButton";
import { TECHNOLOGIES } from "@/utils";
import { BgColor, CaseStudy } from "@/types/CaseStudies.type";

interface TechStackSectionProps {
  caseStudy: CaseStudy;
  bgColor: BgColor;
}

const TechStackSection: React.FC<TechStackSectionProps> = ({
  caseStudy,
  bgColor,
}) => {
  // Set the initial technology category
  const [technology, setTechnology] = useState(
    caseStudy?.techStackSection?.[0]?.title || "frontend"
  );

  // Memoize selected technologies to avoid unnecessary recomputation
  const selectedTechs = useMemo(() => {
    return (
      caseStudy?.techStackSection?.find(
        (techSection) => techSection.title === technology
      )?.technologies || []
    );
  }, [technology, caseStudy]);

  // Memoize filtered technologies
  const filteredTechs = useMemo(() => {
    return TECHNOLOGIES.filter((tech) => selectedTechs.includes(tech.name));
  }, [selectedTechs]);

  // Memoize unique categories
  const uniqueCategories = useMemo(() => {
    return Array.from(
      new Set(caseStudy?.techStackSection?.map((tech) => tech.title))
    );
  }, [caseStudy]);

  // Render early if caseStudy is not found
  if (!caseStudy) {
    return null;
  }

  return (
    <div className="bg-secondary container rounded-[30px] md:rounded-[40px] py-6 md:py-[60px] px-6 md:px-[70px] flex flex-col items-center justify-center mb-[60px] md:mb-[100px]">
      <div className="text-center mb-10 md:mb-11">
        <h2 className="text-[28px] md:text-xl font-medium font-brockmann text-white">
          Technologies and Platforms We Used
        </h2>
      </div>
      <div className="overflow-x-auto w-full mb-10 md:mb-11">
        <div className="flex lg:justify-center gap-2 md:gap-4 whitespace-nowrap">
          {uniqueCategories.map((item, i) => (
            <button
              key={i}
              className={`py-2 px-4 md:py-2 md:px-5 rounded-md hover:bg-accent hover:text-secondary transition-all ease-in-out duration-500 capitalize ${
                item.toLowerCase() === technology.toLowerCase()
                  ? "bg-accent text-secondary"
                  : "bg-dark text-grey"
              }`}
              onClick={() => setTechnology(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="gap-5 mb-10 md:mb-11 flex justify-center flex-wrap">
        {filteredTechs.map((tech, i) => (
          <div
            key={i}
            className={`py-3 bg-[#FAF8F2] rounded-xl flex items-center justify-center border border-dark  ${
              filteredTechs.length > 1 ? "w-[46%]" : "w-full px-4"
            } md:w-[150px] h-[80px]`}
          >
            {tech.icon}
          </div>
        ))}
      </div>
      <div>
        <CommonButton title="Schedule an Interview" />
      </div>
    </div>
  );
};

export default TechStackSection;
