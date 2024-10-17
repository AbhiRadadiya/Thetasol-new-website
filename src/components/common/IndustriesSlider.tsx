"use client";

import React from "react";
import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ECommerceImage from "../../../public/static/images/E-Commerce.svg";
import RightArrowIcon from "../../../public/static/images/RightArrow.svg";
import LeftArrowIcon from "../../../public/static/images/LeftArrow.svg";
import Image from "next/image";
import { INDUSTRIES_SLIDER } from "@/utils";

const PrevArrow: React.FC<ArrowProps> = (props) => {
  const { className, style, onClick } = props;

  const leftPosition =
    typeof window !== "undefined" && window.innerWidth <= 920 ? "4px" : "-80px";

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
        width: "50px",
        height: "50px",
        left: leftPosition,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1,
      }}
      onClick={onClick}
    >
      <Image
        src={LeftArrowIcon}
        alt="Previous"
        loading="lazy"
        style={{ width: "24px", height: "24px", objectFit: "contain" }}
      />
    </div>
  );
};

const NextArrow: React.FC<ArrowProps> = (props) => {
  const { className, style, onClick } = props;

  // Determine the right position based on the screen width
  const rightPosition =
    typeof window !== "undefined" && window.innerWidth <= 920 ? "4px" : "-80px";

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
        width: "50px",
        height: "50px",
        right: rightPosition,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1,
      }}
      onClick={onClick}
    >
      <Image
        src={RightArrowIcon}
        alt="Next"
        loading="lazy"
        style={{ width: "24px", height: "24px", objectFit: "contain" }}
      />
    </div>
  );
};

const IndustriesSlider = () => {
  const settings: Settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    lazyLoad: "ondemand",
    initialSlide: 0,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1270,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 770,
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
      {
        breakpoint: 0,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="overflow-hidden md:overflow-visible	container">
      <Slider {...settings}>
        {INDUSTRIES_SLIDER.map((item, index) => (
          <div key={index} className="px-2">
            <div className="text-black bg-transparent shadow-[0px_4px_10px_0px_#00000014] w-full">
              <Image
                src={item.image}
                alt={`Slide ${index}`}
                loading="lazy"
                className="w-[100%] h-[auto]"
              />
              <div className="bg-white rounded-b-[10px] font-semibold py-2 text-[18px]">
                <p>{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default IndustriesSlider;
