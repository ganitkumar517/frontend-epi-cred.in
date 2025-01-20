'use client'
import React, { useEffect, useState, useRef } from 'react';
const BannerImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731318566/HomePage/nrkv3gnud6yhue802mpi.svg";
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { textSequenceLandingPage } from '../../constants/homeConstant';
import ContactFormDialog from '../common/ContactFormDialog';
import ClaimFormDialog from '../explore-more/ClaimFormDialog';

export default function LandingPage() {

  const [hasClicked, setHasClicked] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);


  const handleButtonClicked = () => {
    setDialogOpen(true);
  };

  const handleFormClose = () => {
    setDialogOpen(false);
  }; // State to track if button has been clicked

  return (
    <div className="h-auto lg:h-[503px] px:2 lg:px-8 lg:pl-28 lg:pr-14 md:px-6 flex flex-col lg:flex-row justify-between items-center lg:mt-16 mt-14">
      <div className="lg:text-left mb-8 lg:mb-0">
        <div className='font-bold text-2xl sm:text-2xl md:text-3xl xl:text-5xl lg:text-2xl text-[#091E42] pl-3 xs:pl-0 '>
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
          <button
            onClick={handleButtonClicked}
            className="shin bg-custom-effect p-3 px-9 rounded-10 mt-24 text-white font-bold hover:scale-105 transition-custom"
          >
            Explore Best Loan Offers
          </button>
          <ClaimFormDialog isShow={isDialogOpen}
            onClose={handleFormClose}
            prize='Explore Best Loan Offers'
            leadBySource="website landing page" />

        </div>
      </div>
      <div className="relative mt-11 lg:mt-0 flex flex-col items-center lg:items-end">
        <Image src={BannerImage} width={460} height={500} alt='banner' priority />
        <div className="lg:hidden mt-20">

          <button
            onClick={handleButtonClicked}
            className="shin bg-custom-effect p-3 px-9 rounded-10 text-white font-bold hover:scale-105 transition-custom"
          >
            Explore Best Loan Offers
          </button>

        </div>
      </div>
    </div>
  );
}
