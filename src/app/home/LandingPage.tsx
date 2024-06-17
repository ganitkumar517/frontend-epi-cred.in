import React from 'react'
import BannerImage from '../../../public/image/banner.svg'
import Image from 'next/image'
import UnderLine from '../../../public/vectors/landingUnderline.svg'
export default function LandingPage() {
    return (
      <div className="bg-gradient-to-b from-[rgba(227,71,49,0.05)] to-[rgba(0,0,0,0.05)] h-[503px] pt-16 pl-24 flex justify-between mt-16">
        <div>
          <div className="relative">
            <h1 className="font-bold text-7xl w-[905px] ">
              Fund your study abroad dream in{" "}
              <span className="text-primary-300">2 days</span>
            </h1>
            <Image src={UnderLine} className="absolute right-72 -bottom-12" />
          </div>
          <button className="bg-primary-300 p-[12px] px-[24px] rounded-10 mt-32 text-white">
            Explore Best Loan Offers
          </button>
        </div>
        <Image src={BannerImage} />
      </div>
    );
}
