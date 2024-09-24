'use client';

import React from 'react'
import EpicredStar from '../../../public/refer-earn/Epicred-star.svg'
import Money from '../../../public/refer-earn/money.svg'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

const ReferLink = () => {
  const router = useRouter()
  return (
    <div className='flex justify-between flex-col lg:flex-row md:px-16 px-4 py-4 mt-10'>
      <div>
        <h1 className='text-4xl font-bold'>Share your referral link to a <span className='text-gradient'>friend now</span></h1>
        <div className="flex  gap-2 mt-4 ">
          <input type="text" value={"https://www.epicred.in/signup?ref=REF-ABC123XYZ"} disabled className=" opacity-55 lg:w-[300px] xl:w-[500px] w-[500px] p-2 my-6 bg-gray-50 border border-gray-800 text-gray-500 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500    dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
          <button onClick={() => router.push('/auth')} className="shin bg-custom-effect p-2 my-6 w-[240px] rounded-10  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom">
            Refer Now
          </button>
        </div>
      </div>
      <div className='flex gap-3  justify-center lg:justify-normal'>
        <Image src={EpicredStar} alt="flag" className='' height={130} width={100} />
        <p className='font-bold gap-3 mt-16 text-3xl'><span className='px-2'>+</span>   You   <span className='px-2'>=</span></p>
        <Image src={Money} alt="flag" className='lg:mt-2 mt-10' height={100} width={100} />
      </div>
    </div>
  )
}

export default ReferLink
