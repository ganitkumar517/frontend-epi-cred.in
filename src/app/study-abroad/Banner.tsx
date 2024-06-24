import Image from "next/image";
import React from "react";
import BannerImage from "../../../public/study-abroad/banner.svg";
export default function Banner() {
  return (
    <div>
      <Image src={BannerImage} alt="bannerImage" className="w-full" />
      <p className="text-neutral-900 font-bold text-xl text-center p-2">
        Discover your study abroad costs with our personalized expense
        calculator.
      </p>
    </div>
  );
}
