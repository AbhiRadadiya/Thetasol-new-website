"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import error404 from "../../public/static/images/img-error-404.svg";
import CommonButton from "@/components/common/CommonButton";

const NotFound = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] pb-4 overflow-hidden">
      <div className="flex justify-center mb-10">
        <div className="w-72 sm:w-96">
          <Image
            src={error404}
            alt="mantis"
            loading="lazy"
            width={396}
            height={370}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="flex flex-col items-center space-y-4 text-center">
        <h1 className="text-4xl font-bold">Page Not Found</h1>
        <p className="text-gray-500 w-3/4 sm:w-3/5">
          The page you are looking for was moved, removed, renamed, or might
          never exist!
        </p>
        <Link href={"/"} passHref legacyBehavior>
          <CommonButton title="Go Back Home" />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
