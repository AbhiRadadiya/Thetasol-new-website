import React from "react";
import CommonButton from "../../components/common/CommonButton";
import CheckIcon from "../../../public/static/images/CheckIcon.svg";
import ZImage from "../../../public/static/images/Vector 1.svg";
import FixedPriceIcon from "../../../public/static/images/fixed-price.svg";
import DedicatedResourceIcon from "../../../public/static/images/dedicated-resource.svg";
import TimeAndMaterialIcon from "../../../public/static/images/time-and-material.svg";
import Image from "next/image";

const EngagementModalSection = () => {
  const engagementSections = [
    {
      title: "Fixed Price",
      icon: FixedPriceIcon,
      description:
        "Our Fixed Price model is perfect for well-defined projects with clear requirements and timelines, offering cost certainty and minimal risks. With agreed-upon scope, deliverables, and budget upfront, you get high-quality solutions on time and within budget.",
      points: [
        "Predetermined scope, budget, and timeline.",
        "Best for well-defined projects with minimal changes.",
        "Cost certainty ensures budget adherence.",
        "Clear deliverables and milestones agreed upon upfront.",
        "Reduced risk with a structured project approach.",
        "Ideal for projects with specific, unchanging requirements.",
      ],
      ctaBtnText: "Get a Fixed Price Quote",
    },
    {
      title: "Dedicated Resources",
      icon: DedicatedResourceIcon,
      description:
        "Our Dedicated Resource model gives you direct access to skilled professionals working exclusively on your project. This flexible approach lets you scale your team, manage priorities, and maintain full control over the development process—ideal for long-term projects or ongoing support.",
      points: [
        "Access to a dedicated professional/team for your project.",
        "Flexible scaling of resources as project demands change.",
        "Direct control over task prioritization and project flow.",
        "Enhanced collaboration with a focused team.",
        "Continuous development and faster time-to-market.",
        "Ideal for long-term projects or ongoing support needs.",
      ],
      ctaBtnText: "Hire a Dedicated Expert",
    },
    {
      title: "Time & Material",
      icon: TimeAndMaterialIcon,
      description:
        "The Time & Material model is ideal for projects with evolving requirements, offering flexibility by charging for actual time and resources used. This approach is perfect for dynamic scopes, allowing you to adapt and ensure the final product meets your business needs.",
      points: [
        "Pay only for the time and resources used.",
        "Perfect for projects with evolving or unclear requirements.",
        "Flexibility to adapt the project scope as needs change.",
        "Allows for iterative development and continuous improvement.",
        "Agility to incorporate new insights and feedback.",
        "Ideal for projects where flexibility and adaptability are key.",
      ],
      ctaBtnText: "Start a Flexible Project",
    },
  ];

  return (
    <div className="relative bg-accent rounded-[24px] md:rounded-[72px] text-black py-6 md:py-[60px] mb-[60px] md:mb-[102px] px-6 md:p-0">
      <div className="container md:px-8">
        <div className="flex flex-col items-center justify-center text-center gap-4">
          <h2 className="text-[28px] md:text-xl font-medium font-brockmann">
            Our Engagement Model
          </h2>
          <p className="text-[14px] md:text-lg max-w-full md:max-w-3xl">
            Our engagement model delivers tailored solutions designed for
            optimal collaboration and exceptional results.
          </p>
        </div>
        <div className="flex justify-center mt-6 md:mt-11 md:gap-4 lg:gap-8 flex-col md:flex-row">
          {engagementSections.map((section, i) => (
            <div
              key={i}
              className="bg-white p-6 lg:p-8 rounded-3xl flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-2">
                  <Image
                    src={section.icon}
                    alt={section.title}
                    height={50}
                    width={25}
                  />
                  <h3 className="text-[26px] lg:text-[34px] xxl:text-[42px] font-medium">
                    {section?.title}
                  </h3>
                </div>
                <p>{section.description}</p>
                <div className="mt-4 md:mt-6 flex flex-col gap-2 md:gap-4">
                  {section?.points.map((point, i) => (
                    <div key={i} className="flex gap-3 lg:gap-5 items-start">
                      <Image
                        src={CheckIcon}
                        alt="check-icon"
                        loading="lazy"
                        className="w-[18px] lg:w-auto h-[28px] lg:h-auto md:pt-2"
                      />
                      <p className="text-[16px] lg:text-[20px]">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 md:mt-10">
                <CommonButton
                  title={section?.ctaBtnText}
                  color="white"
                  className="w-full md:w-auto whitespace-nowrap"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute left-0 bottom-[376px] hidden xl:block">
        <Image
          src={ZImage}
          alt="vector"
          loading="lazy"
          className="invert sepia-[1%] saturate-[82%] hue-rotate-[263deg] brightness-[120%] contrast-[100%] opacity-25"
        />
      </div>
    </div>
  );
};

export default EngagementModalSection;
