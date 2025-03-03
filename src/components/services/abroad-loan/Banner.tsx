'use client'
import React from 'react';
const AbroadLoan = "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/ikfdijsvkausru9a87uq";
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';



export default function Banner() {


  const textSequenceLandingPage = [
    'collateral',
    1000,
    'co-applicant',
    1000,
    'additional charges',
    1000,
    'bank visit',
    1000,
    'hassle',
    1000
  ];

  return (
    <div className=" py-10 h-auto lg:h-[503px] px:1 lg:px-20 md:px-6 flex flex-col lg:flex-row justify-between items-center " style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className="lg:text-left mb-8 lg:mb-0 lg:block flex justify-center w-full">
        <div className='mb-6 text-start font-bold flex flex-col text-xl  xs:text-2xl md:text-3xl xl:text-5xl lg:text-4xl  text-[#091E42]  '>
          Abroad Study Loan without {" "}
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
      </div>
      <div className="flex justify-center">
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
          <Image
            src={AbroadLoan}
            alt="flag"
            layout="fill" // Dynamically fills the container
            objectFit="contain" // Maintains aspect ratio
            className="rounded-lg" // Optional: adds rounded corners
          />
        </div>
      </div>

    </div>

  );
}
