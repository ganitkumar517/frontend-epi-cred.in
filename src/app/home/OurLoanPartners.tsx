import React from 'react';
import Image from 'next/image';
import { loanPartners } from './constant';
import HighLighter from '../../../public/vectors/loanPartner.svg'
import Heading from './Heading';
import Marquee from "react-fast-marquee";
export default function OurLoanPartners() {
    return (
      <div className="flex justify-center flex-col text-center gap-24 bg-[#F5F6F7] py-14 w-full overflow-hidden">
        <Heading
          startText={"Our loan"}
          endText={"partners"}
          HighLighterComponent={
            <Image
              src={HighLighter}
              className="absolute left-[95%] -bottom-4"
            />
          }
        />
        <div className="flex justify-evenly  ">
          <Marquee
            speed={200}
            gradient={true}
            gradientColor={"#F5F6F7"}
            gradientWidth={400}
          >
            {[...loanPartners, ...loanPartners].map((partner, index) => (
              <Image
                key={index}
                src={partner.logo}
                alt={partner.name}
                width={170}
                height={60}
                className="logo m-8"
              />
            ))}
          </Marquee>
        </div>
      </div>
    );
}
