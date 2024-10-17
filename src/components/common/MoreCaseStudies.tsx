import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import RightArrowIcon from "../../../public/static/images/BlurRightArrow.svg";
import { SimilarCaseStudy } from "@/types/CaseStudies.type";
import { CDN_URL } from "@/config";
import { CASE_STUDIES_LIMIT } from "@/utils";
import MoreCaseStudySkeleton from "./skeletons/MoreCaseStudySkeleton";

interface CaseStudiesProps {
  isLimit?: boolean;
  similarCaseStudies?: SimilarCaseStudy[];
  title: string;
  subTitle?: string;
  children?: React.ReactNode;
  titleClassName?: string;
}

const MoreCaseStudies: React.FC<CaseStudiesProps> = ({
  isLimit = true,
  similarCaseStudies,
  title = "Case Studies",
  subTitle,
  children,
  titleClassName = "md:text-[48px]",
}) => {
  const [caseStudies, setCaseStudies] = useState<SimilarCaseStudy[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (similarCaseStudies) {
      setCaseStudies(similarCaseStudies);
      return;
    }
    fetchCaseStudies(isLimit);
  }, []);

  const fetchCaseStudies = async (isLimit: boolean) => {
    try {
      const response = await fetch(
        `/api/case-study${isLimit ? `?limit=${CASE_STUDIES_LIMIT}` : ""} `
      );
      const { data } = await response.json();
      setCaseStudies(data);
    } catch (error) {}
  };

  if (!caseStudies.length) {
    return <MoreCaseStudySkeleton />;
  }

  return (
    <section className="container text-secondary px-6 md:px-8 mb-[60px]">
      <div className="text-center my-7">
        <h2
          className={`text-[28px] ${titleClassName} font-black font-brockmann`}
        >
          {title}
        </h2>
        {subTitle && (
          <p className="text-[14px] md:text-lg pt-3 mx-auto">{subTitle}</p>
        )}
      </div>
      <div className="py-[20px] md:py-[36px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-20 xl:gap-10">
        {caseStudies?.map((project, i) => (
          <div
            key={i}
            className="flex flex-col items-center border-secondary border-2 rounded hover:shadow-[3px_3px_0px_0px_#000000] hover:transition-all shadow-lg"
          >
            <Link href={`/case-studies/${project.slug}`}>
              <Image
                src={`${CDN_URL}/${project.displayImage}`}
                alt="ios-app-development"
                loading="lazy"
                className="w-full"
                width={990}
                height={1320}
              />
              <div className="flex flex-col gap-2 md:gap-3 text-start p-5 border-t-2 border-secondary">
                <h3 className="text-[26px] md:text-[30px] leading-[36px] font-black">
                  {project.shortName}
                </h3>
                <p className="max-md:text-[14px] max-w-[400px]">
                  {project.shortDescription}
                </p>
                <Link href={`/case-studies/${project.slug}`}>
                  <p className="text-sky text-base font-medium flex gap-2 items-center group cursor-pointer">
                    <span>Explore Case Study</span>
                    <Image
                      alt="right-arrow"
                      src={RightArrowIcon}
                      className="w-4 md:w-5 transform transition-transform duration-300 ease-in-out rotate-[-45deg] group-hover:rotate-0"
                    />
                  </p>
                </Link>
              </div>
            </Link>
          </div>
        ))}
      </div>
      {children}
    </section>
  );
};

export default MoreCaseStudies;
