import React from 'react';
import Image from 'next/image';
import { loanPartners } from './constant';
import Heading from './Heading';
import Marquee from "react-fast-marquee";
export default function OurLoanPartners() {
  return (
    <div className="flex justify-center flex-col text-center lg:gap-16 xl:gap-16 gap-5 lg:py-20 xl:py-20 py-10 w-full overflow-hidden" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <Heading
        startText={"Our loan"}
        endText={"partners"}
      />
      <div className="flex justify-evenly wow animate__animated animate__fadeInUp">
        <Marquee
          speed={80}
          pauseOnHover={true}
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
              width={170}
              height={60}
              className="logo m-8 wow animate__animated animate__fadeInUp"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
}
