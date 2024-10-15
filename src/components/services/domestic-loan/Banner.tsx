'use client'
import React from 'react';
import AbroadLoan from '../../../../public/services/abroad-loan.svg';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';



export default function Banner() {


  const textSequenceLandingPage = [
    'with lowest interest rates', 1000,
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
    <div className=" py-10 h-auto lg:h-[503px] px:1 lg:px-20 md:px-6 flex flex-col lg:flex-row justify-between items-center " style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className="lg:text-left mb-8 lg:mb-0 lg:block flex justify-center w-full">
        <div className='lg:text-start w-full text-center mb-6  font-bold flex flex-col text-2xl sm:text-2xl md:text-3xl xl:text-5xl lg:text-2xl text-[#091E42] wow animate__animated animate__fadeInUp'>
          Education Loan {" "}
          <div>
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
          <button className="shin bg-custom-effect p-3 px-9 rounded-10 mt-24 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
            Explore Best Loan Offers
          </button>
        </div>
      </div>
      <div className="flex justify-center">
        <Image
          src={AbroadLoan}
          alt="banner"
          width={500}
          height={500}
          className="
              w-56 h-56
              md:w-64 md:h-64
              lg:w-72 lg:h-72
              xl:w-80 xl:h-80
            "
        />
      </div>
      <button className="lg:hidden shin bg-custom-effect p-3 px-9 rounded-10 mt-16 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
        Explore Best Loan Offers
      </button>
    </div>

  );
}
