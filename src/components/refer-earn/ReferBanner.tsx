'use client';

import Image from 'next/image'
import React from 'react'
import ReferEarn from '../../../public/refer-earn/Refer-earn.svg'
import { useRouter } from 'next/navigation'

const ReferBanner = () => {
  const router = useRouter()
  return (
    <div className="bg-white flex flex-col  py-16"
    style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
        <div className='flex justify-between px-16'>
            <div className='gap-6 mt-16'>
      <h1 className='font-bold text-[49px]'>Refer your friends to earn</h1>
      <h1 className='font-bold text-[48px] text-gradient text-gradient'>unlimited cash</h1>
      <p className='text-normal text-[20px]'>Earn ₹2,000 on every successful referral. Get a ₹5,000 bonus<br/> on every 5th referral.</p>
            <button onClick={()=>router.push('/login')} className="shin bg-custom-effect p-2 my-6 w-[180px] rounded-10 mt-16 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom">
           Refer Now

          </button>
            </div>
            <Image src={ReferEarn} alt="flag" className='' height={500} width={500}/>
        </div>
        
    </div>
  )
}

export default ReferBanner
