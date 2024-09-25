'use client';

import Image from 'next/image'
import React from 'react'
import ReferEarn from '../../../public/refer-earn/Refer-earn.svg'
import { useRouter } from 'next/navigation'

const ReferBanner = () => {
  const router = useRouter()
  return (
    <div className="bg-white flex flex-col py-16"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex flex-col-reverse md:flex-row justify-between lg:px-16 px-8'>
        <div className='flex flex-col gap-6 mt-8 lg:mt-16'>
          <h1 className='font-bold text-4xl lg:text-5xl'>Refer your friends to earn</h1>
          <h1 className='font-bold text-4xl lg:text-5xl text-gradient'>unlimited cash</h1>
          <p className='text-base lg:text-xl py-4 lg:py-8 text-justify'>
            Earn ₹2,000 on every successful referral. Get a ₹5,000 bonus on every 5th referral.
          </p>
          <button
            onClick={() => router.push('/login')}
            className="shin bg-custom-effect p-2 my-6 w-[150px] lg:w-[180px] rounded-10 mt-10 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
          >
            Refer Now
          </button>
        </div>
        <div className="flex justify-center mt-8 lg:mt-0">
          <Image
            src={ReferEarn}
            alt="flag"
            className='w-[250px] h-[250px] lg:w-[500px] lg:h-[500px]'
            height={500}
            width={500}
          />
        </div>
      </div>
    </div>
  )
}

export default ReferBanner
