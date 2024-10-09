'use client'
import React from 'react';
import DomesticLoan from '../../../../public/services/domestic-loan.svg';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';



export default function Banner() {
  

    const textSequenceLandingPage = [
        'with lowest interest rates', 1000 ,
        'within 2 days',
        1000,
        'with zero hidden charges',
        1000,
        'with best interest upto 9.75%',
        1000,
        'without collateral',
        1000,
        'with same day disbursement',
        1000
    ];

  return (
    <div className="h-auto lg:h-[503px] px:1 lg:px-8 lg:pl-28 lg:pr-14 md:px-6 flex flex-col lg:flex-row justify-between items-center " style={{backgroundImage:"url('/image/HowItWorkBackground.svg')"}}>
      <div className="lg:text-left mb-8 lg:mb-0">
        <div className='font-bold  text-2xl sm:text-2xl md:text-3xl xl:text-5xl lg:text-2xl text-[#091E42] wow animate__animated animate__fadeInUp'>
        Education Loan    {" "}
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
         
            <button className="shin bg-custom-effect p-3 px-9 rounded-10 mt-24 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
              Explore Best Loan Offers
            </button>
          
        </div>
      </div>
      <div className="relative mt-11 lg:mt-0 flex flex-col items-center lg:items-end">
        <Image src={DomesticLoan} alt='banner' className='wow animate__animated animate__fadeInUp' />

           
          
        </div>
      </div>
    
  );
}
