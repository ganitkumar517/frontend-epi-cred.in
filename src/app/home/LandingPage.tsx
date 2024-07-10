'use client'
import React from 'react';
import BannerImage from '../../../public/image/banner.svg';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { textSequenceLandingPage } from './constant';

export default function LandingPage() {
  return (
    <div className="h-[503px] pl-28 pr-14 flex justify-between items-center mt-16">
      <div>
        <div className='font-bold text-5xl text-[#091E42]  wow animate__animated animate__fadeInUp'>
          Fund your study abroad dream {" "}
          <div>
            <TypeAnimation
              sequence={textSequenceLandingPage}
              speed={80}
              deletionSpeed={80}
              repeat={Infinity}
              className='text-gradient'
            />
          </div>
        </div>
        <button className="shin bg-custom-effect p-3 px-6 rounded-10 mt-32 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom ">
          Explore Best Loan Offers
        </button>
      </div>
      <Image src={BannerImage} alt='banner' className=' wow animate__animated animate__fadeInUp' />
    </div>
  );
}
