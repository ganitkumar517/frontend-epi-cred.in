import React from 'react';
import Image from 'next/image';
import { loanPartners } from './constant';
import HighLighter from '../../../public/vectors/loanPartner.svg'
import Heading from './Heading';
export default function OurLoanPartners() {
    return (
        <div className='flex justify-center flex-col text-center gap-24 bg-[#F5F6F7] py-14 w-full overflow-hidden'>
            <Heading startText={"Our loan"} endText={"partners"} HighLighterComponent={<Image src={HighLighter} className='absolute right-[38%] -bottom-4' />} />
            <div className='flex justify-evenly animation gap-28 '>
                {loanPartners.map((partner, index) => (
                    <Image key={index} src={partner.logo} alt={partner.name} width={170} height={60} className="logo" />
                ))}
                {loanPartners.map((partner, index) => (
                    <Image key={index} src={partner.logo} alt={partner.name} width={170} height={60} className="logo" />
                ))}
                {loanPartners.map((partner, index) => (
                    <Image key={index} src={partner.logo} alt={partner.name} width={170} height={60} className="logo" />
                ))}
                <Image src={loanPartners[0].logo} alt={loanPartners[0].name} width={170} height={60} className="logo" />
            </div>
        </div>
    );
}
