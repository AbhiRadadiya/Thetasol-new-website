import Image from "next/image";
import React from "react";
import snake from "../../../public/static/images/Vector 5.svg";

const SnakeImage = () => {
  return (
    <div className="flex place-content-center mt-10 mb-14 md:mb-[100px]">
      <Image src={snake} alt="" priority className="h-[70px] md:h-[100%]" />
    </div>
  );
};

export default SnakeImage;
