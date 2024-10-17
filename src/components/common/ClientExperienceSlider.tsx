"use client";

import React from "react";
import Slider from "react-slick";
import ProfileImage from "../../../public/static/images/client-profile/unknown-person.webp";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { feedbacks } from "@/utils";

const ClientExperienceSlider = () => {
  const settings = {
    infinite: true,
    speed: 4000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    centerMode: true,
    centerPadding: "20px",
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280, // Desktops and laptops
        settings: {
          slidesToShow: 2,
          centerPadding: "30px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "20px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          centerPadding: "10px",
        },
      },
    ],
  };

  return (
    <div className="overflow-hidden">
      <Slider {...settings}>
        {feedbacks.map((item, index) => (
          <div key={index} className="px-4">
            <div className="items-start p-6 bg-secondary h-[400px] lg:h-[300px] rounded-2xl">
              <div className="flex items-start md:items-center gap-3 md:gap-6 flex-col md:flex-row">
                <Image
                  src={item.profileImg || ProfileImage}
                  alt="Profile Picture"
                  className="rounded-full object-cover w-[60px] h-[60px]  md:w-[80px] md:h-[80px]"
                  loading="lazy"
                />
                <div className="flex flex-col">
                  <h3 className="text-[18px] md:text-[22px] font-semibold text-white">
                    {item.name}
                  </h3>
                  <h4 className="md:text-md text-white">{item.designation}</h4>
                </div>
              </div>
              <p className="text-[14px] md:text-[16px] mt-2 md:mt-4 text-white">
                {item.feedback}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ClientExperienceSlider;
