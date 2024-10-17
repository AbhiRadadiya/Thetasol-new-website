"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BrainstormImage from "../../../public/static/images/Brainstorm icon.svg";
import DesignImage from "../../../public/static/images/Design icon.svg";
import DevelopmentImage from "../../../public/static/images/Development icon.svg";
import TestingImage from "../../../public/static/images/Testing icon.svg";
import RightArrowIcon from "../../../public/static/images/RightArrow.svg";
import LeftArrowIcon from "../../../public/static/images/LeftArrow.svg";

const PrevArrow: React.FC<ArrowProps> = (props) => {
  const { className, style, onClick } = props;

  const leftPosition =
    typeof window !== "undefined" && window.innerWidth <= 920 ? "0px" : "-8px";
  const heightWidth =
    typeof window !== "undefined" && window.innerWidth <= 420 ? "30px" : "50px";

  return (
    <div
      className={className}
      style={{
        ...style,
        backgroundColor: "#FFFFFF",
        boxShadow: "-2px 2px 0px 0px #000000",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: heightWidth,
        height: heightWidth,
        left: leftPosition,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1,
      }}
      onClick={onClick}
    >
      <Image
        src={LeftArrowIcon}
        className="w-6 h-6 object-contain"
        alt="Previous"
        loading="lazy"
      />
    </div>
  );
};

const NextArrow: React.FC<ArrowProps> = (props) => {
  const { className, style, onClick } = props;

  const rightPosition =
    typeof window !== "undefined" && window.innerWidth <= 920 ? "0px" : "-8px";
  const heightWidth =
    typeof window !== "undefined" && window.innerWidth <= 420 ? "30px" : "50px";

  return (
    <div
      className={className}
      style={{
        ...style,
        backgroundColor: "#FFFFFF",
        boxShadow: "2px 2px 0px 0px #000000",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: heightWidth,
        height: heightWidth,
        right: rightPosition,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1,
      }}
      onClick={onClick}
    >
      <Image
        src={RightArrowIcon}
        className="w-6 h-6 object-contain"
        alt="Next"
        loading="lazy"
      />
    </div>
  );
};

const DevelopmentProcess = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1290,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 2000,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 1020,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const slides = [
    {
      title: "Brainstorm Ideas/Problems",
      description:
        "We begin by deeply understanding your business challenges and opportunities, brainstorming ideas, and identifying key problems that need to be addressed.",
      image: BrainstormImage,
    },
    {
      title: "Strategic Proposal",
      description:
        "Based on our insights, we propose strategic solutions that align with your business objectives and lay the foundation for the project.",
      image: DesignImage,
    },
    {
      title: "Visual Structuring",
      description:
        "Our design team then translates these solutions into intuitive, user-centric designs, creating wireframes and prototypes that reflect your vision.",
      image: DevelopmentImage,
    },
    {
      title: "Core Development",
      description:
        "With a clear design in hand, our developers build the solution using cutting-edge technologies, ensuring a robust and scalable product.",
      image: TestingImage,
    },
    {
      title: "Quality Assurance",
      description:
        "We rigorously test the solution across various scenarios to ensure it meets the highest standards of quality, performance, and security.",
      image: TestingImage,
    },
    {
      title: "Iterative Improvement",
      description:
        "Our process doesn’t stop at deployment. We gather feedback, analyze performance, and iterate on the solution to continually enhance its value.",
      image: TestingImage,
    },
  ];

  return (
    <div className="overflow-hidden md:overflow-visible container mx-auto">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="md:px-4 px-2 ">
            <div className="bg-dark p-9 rounded-xl  h-[400px] text-white hover:bg-accent hover:text-black parent-div">
              <div className="flex justify-center items-center">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className=" image-to-reset invert sepia-[1%] saturate-[82%] hue-rotate-[263deg] brightness-[120%] contrast-[100%]"
                />
              </div>
              <div className="flex justify-center flex-col text-start gap-2 mt-4 ">
                <h3 className="md:text-[32px] text-md font-semibold leading-[normal]">
                  {index + 1}. &nbsp;
                  {slide.title}
                </h3>
                <p>{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default DevelopmentProcess;
