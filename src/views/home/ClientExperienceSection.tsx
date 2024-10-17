"use client";

import React, { useEffect, useRef } from "react";
import ClientExperienceSlider from "../../components/common/ClientExperienceSlider";

const ClientExperienceSection = () => {
  // const videoRef = useRef(null);

  // useEffect(() => {
  //   const videoElement = videoRef.current;

  //   // Callback function for IntersectionObserver
  //   const handleIntersection = (entries) => {
  //     entries.forEach((entry) => {
  //       if (entry.isIntersecting) {
  //         videoElement.play(); // Play video when it enters the viewport
  //       } else {
  //         videoElement.pause(); // Pause video when it exits the viewport
  //       }
  //     });
  //   };

  //   // Create an IntersectionObserver instance
  //   const observer = new IntersectionObserver(handleIntersection, {
  //     threshold: 0.5, // Play video when 50% of it is visible
  //   });

  //   // Observe the video element
  //   if (videoElement) {
  //     observer.observe(videoElement);
  //   }

  //   // Cleanup observer on component unmount
  //   return () => {
  //     if (videoElement) {
  //       observer.unobserve(videoElement);
  //     }
  //   };
  // }, []);

  return (
    <div className="bg-accent py-9 md:py-[100px] md:py-[100px] rounded-[32px] md:rounded-[72px] mb-[60px] md:mb-[100px] text-black">
      <div>
        <div className="container flex flex-col md:flex-row justify-between mb-8 md:mb-[72px] lg:px-8 px-6">
          <div className="max-w-full md:max-w-[55%] lg:max-w-[42%] mb-10 md:mb-0">
            <h2 className="text-[28px] lg:text-xl md:text-[39px] font-medium font-brockmann">
              Know About Our Client’s Experience
            </h2>
            <p className="mt-6 md:text:[17px] lg:text-lg text-[14px] text-black">
              In every client partnership, we prioritize a win-win approach. We
              investment, both in terms of cost and time. Our focus extends
              beyond merely delivering software products; we strive to address
              real-world challenges and provide meaningful solutions.
            </p>
          </div>
          <div className="w-full md:w-auto">
            <video
              controls
              muted
              // preload="metadata"
              // controlsList="nodownload noremoteplayback"
              className="rounded-xl w-[400px] lg:w-[576px]"
              src="/static/video/video-testimonial.mp4"
              typeof="video/mp4"
            >
              {/* <source
                src="/static/video/video-testimonial.mp4"
                type="video/mp4"
              /> */}
            </video>
          </div>
        </div>
        <div>
          <ClientExperienceSlider />
        </div>
      </div>
    </div>
  );
};

export default ClientExperienceSection;
