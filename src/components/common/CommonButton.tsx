"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface CommonButtonProps {
  title: string;
  color?: "white" | "blue";
  bg?: "darkBlue" | "lightBlue";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const CommonButton: React.FC<CommonButtonProps> = ({
  title,
  color = "blue",
  bg,
  className,
  onClick,
}) => {
  const router = useRouter();
  const baseClasses = `hover:shadow-[3px_3px_0px_0px_#000000] border shadow-[4px_4px_0px_0px_#000000]
   text-secondary font-semibold rounded-md border-solid border-secondary transition-all duration-500 text-[12px] md:text-[16px]`;

  const colorClasses =
    color === "white" && bg === "darkBlue"
      ? "bg-white hover:bg-sky hover:text-white px-8 py-4"
      : color === "white"
      ? "bg-white hover:bg-accent px-8 py-4"
      : "bg-accent hover:bg-sky hover:text-white md:px-10 md:py-5 py-4 px-[30px]";

  return (
    <button
      className={`${baseClasses} ${colorClasses} ${className}`}
      onClick={onClick ? onClick : () => router.push("/contact-us")}
    >
      {title}
    </button>
  );
};

export default CommonButton;
