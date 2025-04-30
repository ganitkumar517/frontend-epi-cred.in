import Image from 'next/image'
import React from 'react'
import Loan from '../../../../public/services/loan.png'
import Globe from '../../../../public/services/globe.png'

const ExploreLoan = () => {
  return (
    <div className='px-4'>
      <h1 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center mt-16'>
      Explore Our
                <span className='text-gradient'>  Education Loans</span>
            </h1>
            <div className='flex flex-col lg:flex-row justify-center items-center xl:gap-28 gap-12 mt-16'>
              <div className='flex flex-col justify-center items-center gap-4 md:p-3 border p-4 border-[#969696] w-full md:w-[450px] rounded-2xl '>
               <Image src={Loan} alt='domestic-loan' width={100} height={100} />
               <h2  className=' text-xl text-[#3A3A3A] font-semibold text-center mt-2'>
                  Domestic
                <span className='text-gradient'>  Education Loans</span></h2>
                <ul className='text-[#8D8D8D] md:text-base text-sm list-disc px-4'>
                  <li>For UG and PG programs across India</li>
                  <li>Covers tuition, hostel, books, and more</li>
                  <li>Quick disbursal with minimal documentation</li>
                </ul>
                <button
            className="shin bg-custom-effect p-2 sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
          >
           Speak to an Advisor
          </button>
              </div>
              <div className='flex flex-col justify-center items-center gap-4 md:p-3 p-4 border border-[#969696] w-full md:w-[450px] rounded-2xl '>
               <Image src={Globe} alt='abroad-loan' width={100} height={100} />
               <h2  className=' text-xl text-[#3A3A3A] font-semibold text-center mt-2'>
                 Abroad
                <span className='text-gradient'>  Education Loans</span></h2>
                <ul className='text-[#8D8D8D] md:text-base text-sm list-disc px-4'>
                  <li>Covers top countries: US, UK, Canada, Europe & more</li>
                  <li>Pre-admission loan availability</li>
                  <li>Collateral and Non-Collateral options available</li>
                </ul>
                <button
            className="shin bg-custom-effect p-2  sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
          >
           Speak to an Advisor
          </button>
              </div>
            </div>
    </div>
  )
}

export default ExploreLoan
