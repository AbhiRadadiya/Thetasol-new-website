import React from "react";
import Image from "next/image";
import Link from "next/link";

interface IconButtonProps {
  imageSrc: string;
  altText: string;
  path: string;
}

const IconButton: React.FC<IconButtonProps> = ({ imageSrc, altText, path }) => {
  return (
    <Link
      className="group border border-solid border-[#C1C5C7] p-2 rounded hover:bg-accent hover:border-accent transition-colors duration-500 min-h-8 min-w-8 flex justify-center"
      href={path}
      target="_blank"
    >
      <Image
        src={imageSrc}
        alt={altText}
        className="group-hover:brightness-0 group-hover:invert-0 transition-transform duration-500"
      />
    </Link>
  );
};

export default IconButton;
