"use client";
import React from "react";
import Image from "next/image";
import visionImage from "../../../public/static/images/vision.jpg";
import MissionImage from "../../../public/static/images/Mission.jpg";
import LinkedinIcon from "../../../public/static/images/linkedin.svg";
import { OUR_VALUES } from "../../utils";
import IconButton from "../../components/common/IconButton";
import StructureSchemaLoad from "@/components/common/StructureSchemaLoad";
import { getAboutUsSchema } from "@/schemas/aboutUs.schema";
import MoreCaseStudies from "@/components/common/MoreCaseStudies";
import { CDN_URL } from "@/config";

const AboutUs = () => {
  const sections = [
    {
      id: 1,
      title: "Our Vision",
      image: visionImage, // Reference to the Vision Image (make sure visionImage is defined)
      alt: "Vision Image",
      description:
        "To be regarded as a trusted technology partner for SMB clients around the globe by providing a broad range of cutting-edge IT solutions.",
    },
    {
      id: 2,
      title: "Our Mission",
      image: MissionImage, // Reference to the Mission Image (make sure MissionImage is defined)
      alt: "Mission Image",
      description:
        "We deliver the highest quality, affordable custom software solutions centered on value & competitive advantage. Thus, elevate our clients’ businesses to the top-most levels of digital security & cutting-edge Internet design.",
    },
  ];
  return (
    <div className="relative">
      <StructureSchemaLoad schemas={getAboutUsSchema()} />
      <div className="container text-white mb-[68px] md:mb-[100px] mt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-40 text-black px-6 md:px-0 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start">
            <div className="flex items-start">
              <div className="text-lg leading-relaxed max-w-full overflow-hidden box-border sm:text-lg">
                <Image
                  src={`${CDN_URL}/general/profile-picture.webp`}
                  alt="About Us"
                  loading="lazy"
                  height={200}
                  width={200}
                  className="float-left mr-6 mb-4 rounded-lg shadow-lg mt-2"
                />
                <h2 className="text-3xl sm:text-[24px] font-medium font-brockmann pb-2">
                  Message from our CEO
                </h2>
                <p>
                  At Theta Solutions, our mission is simple: to empower
                  businesses through technology. I founded this company with a
                  passion for turning challenges into opportunities and helping
                  businesses achieve their goals through innovative solutions.
                </p>
                <br />
                <p>
                  We&apos;re not just a software development company; we&apos;re
                  a partner you can rely on. Our team is dedicated to
                  understanding your needs, collaborating closely, and
                  delivering results that exceed expectations.
                </p>
                <br />
                <p>
                  Thank you for considering Theta Solutions as your technology
                  partner. I look forward to the opportunity to work together
                  and help your business thrive.
                </p>
                <br />
                <div className="flex flex-col items-start mt-4 animate-slideIn">
                  <div className="flex gap-2">
                    <p className="text-lg font-semibold">Sanket Vanani</p>
                    <IconButton
                      imageSrc={LinkedinIcon}
                      altText="Linkedin"
                      path="https://in.linkedin.com/in/sanket-hv"
                    />
                  </div>
                  <p className="text-sm text-gray-600">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>

          <div className="">
            <h2 className="text-3xl sm:text-[24px] font-medium pb-2  font-brockmann">
              Reliable Software Solutions Partner for Your Business
            </h2>
            <p className="max-w-full sm:max-w-xl text-base sm:text-lg leading-relaxed">
              Collaboration is at the heart of everything we do, and our team
              works closely with clients to ensure that every project is
              delivered on time and on budget.
              <br />
              <br />
              Our team is passionate about staying ahead of the curve when it
              comes to emerging technologies, and we are constantly exploring
              new ways to deliver value to our clients.
              <br />
              <br />
            </p>
          </div>
        </div>

        <div className="text-black container xl:max-w-7xl mx-auto justify-center mt-[68px] md:mt-[100px] px-6 md:px-8 gap-8 grid grid-cols-1 lg:grid-cols-2 xl:gap-[120px]">
          {sections.map((section) => (
            <div
              key={section.id}
              className="flex flex-col items-center mb-8 lg:mb-0"
            >
              <div className="w-full h-[200px] md:h-[249px] flex justify-center">
                <Image
                  src={section.image}
                  alt={section.alt}
                  loading="lazy"
                  width={570}
                  height={249}
                  className="object-cover shadow-lg w-full"
                />
              </div>
              <div className="w-full flex flex-col mt-4 px-0 md:px-2 text-center lg:text-left">
                <p className="font-bold font-brockmann text-lg">
                  {section.title}
                </p>
                <p className="mt-2">{section.description}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="bg-secondary py-6 md:py-16 px-6 md:px-8 mx-0 rounded-[40px] my-[68px] md:my-[100px]">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-[28px] md:text-xl font-medium text-white font-brockmann mt-0 md:mt-9">
              Our Values
            </h2>
            <p className="text-base md:text-lg pt-2 md:pt-4 mb-4 md:mb-9">
              We innovate software solutions with a touch of passion and love!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {OUR_VALUES.map((item, i) => (
                <div
                  className="group relative bg-white rounded-lg p-6 md:p-8 shadow-md hover:shadow-xl transform hover:scale-105 transition duration-500 ease-in-out"
                  key={i}
                >
                  <div className="absolute inset-0 bg-transparent group-hover:bg-[#7DD8FF] transition-opacity duration-500 rounded-lg"></div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 relative z-10 font-brockmann">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 relative z-10">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <MoreCaseStudies title="Our Work" />
      </div>
    </div>
  );
};

export default AboutUs;
