import React from 'react'
import Image from 'next/image'
import HowItWork from '../../../../public/services/how-it-works.svg'



const HowItWorks = () => {


  return (
    <div className="flex flex-col justify-center items-center pt-8 px-4 md:px-8">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-[#3A3A3A] py-4 font-bold text-center">
        How it <span className="text-gradient">Works?</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-[#3A3A3A] text-center px-6 sm:px-12 md:px-36">
        We Compare, You Choose
      </p>
      <div className="flex justify-center py-6 sm:py-8 md:py-10 w-full">
        <Image
          src={HowItWork}
          alt="How It Works"
          width={916}
          height={386}
          className="w-full max-w-[600px] sm:max-w-[800px] md:max-w-[916px] lg:max-w-auto h-auto py-3"
        />
      </div>
    </div>
  )
}

export default HowItWorks
