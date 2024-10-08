'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Marquee from "react-fast-marquee";
export default function OurPartners() {
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

   const loanPartners = [
    { "name": "yesim", "logo": "/services/yesim.svg" },
    { "name": "sim-local", "logo": "/services/sim-local.svg" },
    { "name": "tello", "logo": "/services/tello.svg" },
    { "name": "ubigi", "logo": "/services/ubigi.svg" },
    { "name": "Prodigy", "logo": "/services/sim-to-fly.svg" }
    
]

  return (
    <div className="flex justify-center flex-col text-center   gap-5 lg:py-12  py-10 w-full overflow-hidden" >
      <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>
        Our <span className='text-gradient'>Partner</span>
      </h1>
      <p className='text-xl text-[#3A3A3A] px-36'>Partnered with top brands for reliable global SIM card solutions</p>
      <div className="flex justify-evenly wow animate__animated animate__fadeInUp">
        <Marquee
          speed={80}
          pauseOnHover={screenWidth < 768 ? false : true}
          gradient={true}
          gradientColor={"#F5F6F7"}
          gradientWidth={100}
          style={{ transition: 'all 0.5s ease-in-out' }}

        >
          {[...loanPartners, ...loanPartners].map((partner, index) => (
            <Image
              key={index}
              src={partner.logo}
              alt={partner.name}
              width={132}
              height={54}
              className="logo m-8 wow animate__animated animate__fadeInUp lg:w-[170px] lg:h-[60px] w-[132px] h-12"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
}
