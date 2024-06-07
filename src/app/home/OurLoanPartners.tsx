import React from 'react';
import Image from 'next/image';
import { loanPartners } from './constant';

export default function OurLoanPartners() {
    return (
        <div className='flex justify-center flex-col text-center gap-24 bg-[#F5F6F7] py-14 w-full overflow-hidden'>
            <span className='font-bold text-4xl'>
                Our loan <span className='text-primary-300 ml-1'>partners</span>
            </span>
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
