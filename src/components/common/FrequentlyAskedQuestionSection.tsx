"use client";

import React, { useState } from "react";
import PlusIcon from "../../../public/static/images/PlusIcon.svg";
import MinusIcon from "../../../public/static/images/MinusIcon.svg";
import VectorImage from "../../../public/static/images/Vector 11.svg";
import Image from "next/image";
import { FAQS } from "../../utils";

interface FrequentlyAskedQuestionSectionProps {
  faqs: Faqs[];
}

const FrequentlyAskedQuestionSection: React.FC<
  FrequentlyAskedQuestionSectionProps
> = ({ faqs }) => {
  const [open, setOpen] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpen(open === index ? null : index);
  };

  return (
    <div className="relative">
      <div className="container text-secondary mb-[60px] md:mb-[100px] px-8">
        <div className="flex flex-col justify-center items-center text-center mb-6 md:mb-11">
          <h2 className="text-[28px] md:text-xl font-medium text-black font-brockmann">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg pt-4">
            See the answers to some of our most commonly asked questions below.{" "}
          </p>
        </div>
        <div>
          {faqs?.map((faq: Faqs, index: number) => (
            <div
              key={index}
              className="border-b-2 border-grey px-6 py-6 md:py-8"
            >
              <button
                onClick={() => toggleOpen(index)}
                className={`w-full text-left flex justify-between items-center ${
                  open === index && "pb-5"
                }`}
              >
                <div className="font-medium flex items-center gap-3 md:gap-6">
                  <span className="text-[18px] text-[30px]">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="text-[18px] md:text-[22px] font-brockmann">
                    {faq.question}
                  </span>
                </div>
                <Image
                  src={open === index ? MinusIcon : PlusIcon}
                  loading="lazy"
                  alt=""
                  className="w-[30px]"
                />
              </button>
              {open === index && (
                <div className="text-gray-600 pt-4 border-t border-[#E0E1E2] text-[14px] md:text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute right-0 top-[450px] hidden md:bloack">
        <Image src={VectorImage} alt="" loading="lazy" />
      </div>
    </div>
  );
};

export default FrequentlyAskedQuestionSection;
