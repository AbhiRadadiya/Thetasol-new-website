import React from "react";
import SnakeImage from "../../../public/static/images/Vector 5.svg";
import Image from "next/image";
import { OUR_CLIENTS } from "../../utils";

const OurClientSection = () => {
  return (
    <div>
      <div className="container flex flex-col items-center justify-center text-black px-4 md:p-0">
        <div className="max-w-3xl text-center mb-10">
          <h2 className="text-[28px] md:text-xl font-medium font-brockmann">
            Our Clients
          </h2>
          <p className="text-[14px] md:text-lg pt-4 md:p-0">
            In past few years, we have partnered with multiple clients across
            various industries. Every time we had an unique opportunities to
            solve the different problems for our clients and provided the
            tailored solutions that
          </p>
        </div>
        <div className="relative w-full overflow-x-auto">
          <div className="flex flex-wrap items-center justify-center gap-y-6 gap-x-10 whitespace-nowrap">
            {OUR_CLIENTS.map((client, i) => (
              <div key={i}>{client}</div>
            ))}
          </div>
        </div>
        <div className="my-[32px] md:my-[52px]">
          <Image src={SnakeImage} alt="" loading="lazy" />
        </div>
      </div>
    </div>
  );
};

export default OurClientSection;
