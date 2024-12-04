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
    { "name": "yesim", "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/xieg25qfnbwcdnyyerwv.svg" },
    { "name": "sim-local", "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/yc4kpjjggsvc0qo9sefn.svg" },
    { "name": "tello", "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/vaprio72smvfxq4k5dec.svg" },
    { "name": "ubigi", "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/bnuz4oobpr6wlcyb6njp.svg" },
    { "name": "Prodigy", "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/f2dsadhfrycqi2rjbfkq.svg" }

  ]

  return (
    <div className="flex flex-col justify-center items-center text-center gap-5 py-10 lg:py-12 w-full overflow-hidden">
      <h1 className='text-2xl md:text-3xl text-[#3A3A3A] py-4 font-bold'>
        Our <span className='text-gradient'>Partners</span>
      </h1>
      <p className='text-base md:text-xl text-[#3A3A3A] px-4 md:px-24 lg:px-36'>
        Partnered with top brands for reliable global SIM card solutions
      </p>

      <div className="flex justify-evenly py-6 w-full">
        <Marquee
          speed={screenWidth < 768 ? 50 : 80}
          pauseOnHover={screenWidth >= 768}
          gradient={true}
          gradientColor={"#F5F6F7"}
          gradientWidth={100}
        >
          {[...loanPartners, ...loanPartners].map((partner, index) => (
            <div key={index} className="flex items-center justify-center mx-4">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={screenWidth < 768 ? 100 : 132}
                height={screenWidth < 768 ? 40 : 54}
                className="lg:w-[170px] lg:h-[60px] w-[100px] h-[40px] transition-transform duration-500"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
