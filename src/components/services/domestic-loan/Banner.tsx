'use client'
import React from 'react';
const DomesticLoan = "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/o3prfk1av8codagwzuej";
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';



export default function Banner() {


  const textSequenceLandingPage = [
    'with lowest interest rates', 1000,
    'within 2 days',
    1000,
    'with zero hidden charges',
    1000,
    'with best interest upto 9.25%',
    1000,
    'without collateral',
    1000,
    'with same day disbursement',
    1000
  ];


  return (
    <div className=" py-10 h-auto lg:h-[503px] px:1 lg:px-20 md:px-6 flex flex-col lg:flex-row justify-between items-center " style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className="lg:text-left mb-8 lg:mb-0 lg:block flex justify-center w-full">
        <div className='lg:text-start w-full text-center mb-6  font-bold flex flex-col text-xl xs:text-2xl md:text-3xl xl:text-5xl lg:text-4xl text-[#091E42]  '>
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

      </div>
      <div className="flex justify-center">
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
          <Image
            src={DomesticLoan}
            alt="flag"
            layout="fill" // Dynamically fills the container
            objectFit="contain" // Maintains aspect ratio
            className="rounded-lg" // Optional: adds rounded corners
          />
        </div>
      </div>
      <button className="lg:hidden shin bg-custom-effect p-3 px-9 rounded-10 mt-16 text-white font-bold   hover:scale-105 transition-custom" >
        Explore Best Loan Offers
      </button>
    </div>

  );
}
