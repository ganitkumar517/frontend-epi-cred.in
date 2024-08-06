'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { loanPartners } from '../../constants/homeConstant';
import Heading from './Heading';
import Marquee from "react-fast-marquee";
export default function OurLoanPartners() {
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

  return (
    <div className="flex justify-center flex-col text-center lg:gap-16 xl:gap-16 gap-5 lg:py-20 xl:py-20 py-10 w-full overflow-hidden" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <Heading
        startText={"Our loan"}
        endText={"partners"}
      />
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
              height={48}
              className="logo m-8 wow animate__animated animate__fadeInUp lg:w-[170px] lg:h-[60px] w-[132px] h-12"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
}
