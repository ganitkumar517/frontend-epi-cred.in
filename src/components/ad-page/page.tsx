'use client'

import React from 'react'
import LandingPage from './LandingPage'
import Country from '../trending-page/Country'
import StudentTestimonials from './StudentTestimonials'
import FAQ from '../home/FAQ'
import CheckEligibility from './CheckEligibility'
import Image from "next/image";
const Logo =
    "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg";

const page = () => {
  return (
    <div>
        <div className="md:h-16 h-auto w-full border-b bg-white text-black font-bold md:text-base text-[10px] whitespace-nowrap flex md:flex-row flex-col justify-between md:justify-between  items-center fixed z-20 px-4 md:px-8 py-2">
                           
                            <a
                                href="/"
                                className="flex items-center space-x-3 rtl:space-x-reverse"
                            >
                                <Image
                                    src={Logo}
                                    alt="Logo"
                                    width={142}
                                    height={34}
                                    layout="intrinsic"
                                    className=""
                                />
        
                            </a>
        
                            {/* Centered text */}
                            <div className="flex-1  justify-center items-center text-center hidden md:block text-base lg:text-xl xl:text-3xl">
                            Check Your Study Abroad Education Loan Eligibility in Just 2 Minutes
                               
                            </div>
                        </div>
                        <div className='h-6 w-[100%]  md:hidden   bg-[#02347D] text-white font-bold md:text-base text-[10px] whitespace-nowrap flex justify-center items-center top-12 fixed z-20 '>Check Your Study Abroad Education Loan Eligibility in Just 2 Minutes</div>
    
      <LandingPage/>
      <Country/>
      <CheckEligibility/>
      <StudentTestimonials/>
       <FAQ topic='home-page' />
       <CheckEligibility/>
    </div>
  )
}

export default page
