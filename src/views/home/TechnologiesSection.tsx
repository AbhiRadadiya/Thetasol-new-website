"use client";

import React, { useState } from "react";
// import HalfDonutImage from "../../../public/static/images/Vector 7.svg";
// import Image from "next/image";
import CommonButton from "../../components/common/CommonButton";
import { TECHNOLOGIES } from "../../utils";

const TechnologiesSection = () => {
  const [technology, setTechnology] = useState("mobile app");

  // make dynamic array of unique categories from the technologies array
  const uniqueCategories = Array.from(
    new Set(TECHNOLOGIES.map((tech) => tech.category))
  );

  // filter the technology on behalf of selected technology
  const filteredTechs = TECHNOLOGIES.filter(
    (tech) => tech.category === technology
  );

  return (
    <div className="relative">
      <div className="bg-secondary container mx-auto rounded-[30px] md:rounded-[40px] py-6 md:py-[60px] px-6 xl:px-[70px] flex flex-col items-center justify-center mb-[60px] md:mb-[100px]">
        <div className="text-center mb-10 md:mb-11">
          <h2 className="text-[28px] md:text-xl font-medium max-w-full md:max-w-4xl font-brockmann text-white">
            Technologies and Platforms We Used
          </h2>
        </div>
        <div className="overflow-x-auto w-full mb-10 md:mb-11">
          <div className="flex lg:justify-center gap-2 md:gap-4 whitespace-nowrap">
            {uniqueCategories.map((item, i) => (
              <button
                key={i}
                className={`py-2 px-4 md:py-2 md:px-5 rounded-md hover:bg-accent hover:text-secondary transition-all ease-in-out duration-500 capitalize ${
                  item === technology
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
              className="py-3 bg-[#FAF8F2] rounded-xl flex items-center justify-center border border-dark w-[46%] md:w-[150px] h-[80px]"
            >
              {tech.icon}
            </div>
          ))}
        </div>
        <div>
          <CommonButton title="Schedule an Interview" />
        </div>
      </div>
      {/* <div className="hidden md:block absolute left-0 bottom-7">
        <Image src={HalfDonutImage} alt="" loading="lazy" />
      </div> */}
    </div>
  );
};

export default TechnologiesSection;
