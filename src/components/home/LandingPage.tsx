'use client'
import React from 'react';
import BannerImage from '../../../public/image/banner.svg';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { textSequenceLandingPage } from '../../constants/homeConstant';
import { useRouter } from 'next/navigation';
import ContactFormDialog from '../common/ContactFormDialog';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="h-auto lg:h-[503px] px:2 lg:px-8 lg:pl-28 lg:pr-14 md:px-6 flex flex-col lg:flex-row justify-between items-center lg:mt-16 mt-14">
      <div className="lg:text-left mb-8 lg:mb-0">
        <div className='font-bold text-2xl pl-2 sm:pl-0 sm:text-2xl md:text-3xl xl:text-5xl lg:text-2xl text-[#091E42] wow animate__animated animate__fadeInUp'>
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
        <div className="hidden lg:block">
          <ContactFormDialog>
            <button className="shin bg-custom-effect p-3 px-9 rounded-10 mt-24 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
              Explore Best Loan Offers
            </button>
          </ContactFormDialog>
        </div>
      </div>
      <div className="relative mt-11 lg:mt-0 flex flex-col items-center lg:items-end">
        <Image src={BannerImage} alt='banner' className='wow animate__animated animate__fadeInUp' />
        <div className="lg:hidden mt-20">
          <ContactFormDialog>
            <button className="shin bg-custom-effect p-3 px-9 rounded-10  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
              Explore Best Loan Offers
            </button>
          </ContactFormDialog>
        </div>
      </div>
    </div>
  );
}
