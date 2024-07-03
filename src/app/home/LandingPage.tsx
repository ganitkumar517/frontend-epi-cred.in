import React from 'react'
import BannerImage from '../../../public/image/banner.svg'
import Image from 'next/image'
export default function LandingPage() {
  return (
    <div className="h-[503px] pl-28 pr-14 flex justify-between items-center mt-16">
      <div>
        <div className='font-bold text-5xl'>
          Fund your study abroad dream{" "}
          <div className='text-gradient p-2'>
            with zero hidden layer charges
          </div>
        </div>
        <button className="bg-custom-effect p-3 px-6 rounded-10 mt-32 text-[#FFCB45] font-bold">
          Explore Best Loan Offers
        </button>
      </div>
      <Image src={BannerImage} alt='banner' />
    </div>
  );
}
