import React from 'react'
import Image from 'next/image'
import HowItWork from '../../../../public/country-page/how-it-works.png'
import HowItWorkTab from '../../../../public/country-page/how-it-workstab.png'



const HowItWorks = () => {


  return (
    <div className="flex flex-col justify-center items-center pt-8 px-4 md:px-8">
      <h2 className="lg:text-2xl md:text-xl  text-base py-4 font-bold text-center">
        How it <span className="text-gradient">Works?</span>
      </h2>
      <p className="md:text-sm text-xs text-[#3A3A3A] text-center px-6 sm:px-12 md:px-36">
        We Compare, You Choose
      </p>
      <div className='flex py-6 sm:py-10 justify-center lg:block'>
        <Image
          src={HowItWork}
          alt="How to find domestic education loan"
          width={800} 
          height={300} 
          className='w-full py-3 hidden lg:block'
        />
          </div>
          <div className='flex py-6 sm:py-10 justify-center  lg:hidden '>
            <Image
              src={HowItWorkTab}
              alt="How to find domestic education loan"
              width={400} 
              height={900} 
              className='sm:w-full  w-auto py-3'
            />

          </div>
    </div>
  )
}

export default HowItWorks
