'use client'
import React, { useEffect, useState, useRef } from 'react';
const BannerImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731318566/HomePage/nrkv3gnud6yhue802mpi.svg";
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { textSequenceLandingPage } from '../../constants/homeConstant';
import ContactFormDialog from '../common/ContactFormDialog';
import ClaimFormDialog from '../explore-more/ClaimFormDialog';
import Banner from '../../../public/icons/banner.svg'

export default function LandingPage() {

  const [hasClicked, setHasClicked] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  const handleButtonClicked = () => {
    setDialogOpen(true);
  };

  const handleFormClose = () => {
    setDialogOpen(false);
  }; // State to track if button has been clicked

  return (
    <div>

      <div className="h-auto lg:h-[503px] px:2 lg:px-14 xl:px-20  md:px-6 flex flex-col lg:flex-row justify-between items-center lg:mt-10 mt-14">
        {/* <div className="lg:text-left mb-8 lg:mb-0">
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
      </div> */}
        {/* banner section */}

        <div className=" mb-8 lg:mb-0">
          <div className='font-bold text-2xl sm:text-2xl md:text-3xl xl:text-5xl lg:text-2xl text-[#091E42] pl-3 xs:pl-0 '>
            Fund your study abroad dream {" "}
            <div className='!font-normal py-3 px-0.5'>
              <TypeAnimation
                sequence={textSequenceLandingPage}
                speed={80}
                deletionSpeed={80}
                repeat={Infinity}
                className='text-gradient '
              />
            </div>
          </div>
          <div className="hidden lg:block">
            <button
              onClick={handleButtonClicked}
              className="shin p-3 px-9 rounded-10 mt-24 text-white font-bold hover:scale-105 transition-custom"
              style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
            >
              Explore Best Loan Offers
            </button>
            <ClaimFormDialog isShow={isDialogOpen}
              onClose={handleFormClose}
              prize='Explore Best Loan Offers'
              leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
              onClickName='Home Page - Banner button' />

          </div>
        </div>
        <div className="relative mt-11 lg:mt-0 flex flex-col items-center lg:items-end">
          <Image src={Banner} width={460} height={500} alt='banner' priority className='md:w-[460px] md:h-[500px] w-[300px] h-[300px]' />
          <div className="lg:hidden mt-20">

            <button
              onClick={handleButtonClicked}
              className="shin p-3 px-9 rounded-10 text-white font-bold hover:scale-105 transition-custom"
              style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
            >
              Explore Best Loan Offers
            </button>

          </div>
        </div>
      </div>
      <div className='px-4 lg:px-28 grid grid-cols-2 lg:grid-cols-4 justify-between lg:gap-16 gap-2 py-5'>
        <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Payback tenure of 8-15 years</button>
        <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Loan approval in 48 hours</button>
        <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Save upto 8-10 lakhs</button>
        <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Unsecured loans upto INR 1.5 Cr</button>

      </div>
    </div>

  );
}
