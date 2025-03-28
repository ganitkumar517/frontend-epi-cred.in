'use client'
import React, { useEffect, useState, useRef } from 'react';
const BannerImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731318566/HomePage/nrkv3gnud6yhue802mpi.svg";
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { textSequenceLandingPage } from '../../constants/homeConstant';
import ContactFormDialog from '../common/ContactFormDialog';
import ClaimFormDialog from '../explore-more/ClaimFormDialog';
import Banner from '../../../public/icons/epicred-banner.svg'
import BannerTab from '../../../public/icons/home-banner-tab.svg'
import BannerSearch from './BannerSearch';

export default function LandingPage() {

  
  const [isDialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  // State to track if button has been clicked

  return (
    <div className=''>

      <div className="h-auto lg:h-[503px] px-4 lg:px-14 xl:px-20  md:px-6 flex flex-col md:flex-row lg:justify-between md:items-end lg:mt-0 mt-14">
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
          <div className='font-bold text-2xl xl:mb-12 sm:text-2xl md:text-3xl xl:text-5xl lg:text-2xl py-8 text-[#091E42] pl-3 xs:pl-0 '>
          Fund your Education Dream {" "}
            <h1 className='!font-normal py-3 px-0.5'>
              <TypeAnimation
                sequence={textSequenceLandingPage}
                speed={80}
                deletionSpeed={80}
                repeat={Infinity}
                className='text-gradient '
              />
            </h1>
          </div>
          <div className="">
           <BannerSearch/>
          </div>
        </div>
        <div className="relative mt-11 lg:mt-0 flex flex-col items-center lg:items-end">
          <Image src={Banner} width={460} height={500} alt='Student gets graduated with affordable student loan' priority className='w-[548px] h-[400px] lg:block hidden' />
          <Image src={BannerTab} width={291} height={241} alt='Student gets graduated with affordable student loan' priority className=' w-[291px] h-[241px] md:block lg:hidden hidden ' />
        </div>
      </div>
    </div>

  );
}
