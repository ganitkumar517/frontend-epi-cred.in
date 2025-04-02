
import React from 'react'
import Image from 'next/image'

const page = () => {
  return (
    <div className=''>
      <div className='flex xl:gap-20 lg:gap-14 gap-6 items-center'>
        <div className='xl:w-[650px] bg-[#F37A1D] flex justify-center items-center p-14 h-full xl:h-[370px]'>
          <div className='bg-white rounded-2xl'>
            <Image src='/banks-logo/incred.svg' alt='incred-bank' width={320} height={160} className='' />
          </div>
        </div>
        <div className=' flex flex-col gap-2 '>
          <p className='lg:text-5xl text-2xl text-[#F37A1D] font-bold text-nowrap'>InCred Education Loan</p>
          <p className='lg:text-2xl text-base text-[#0C4799] '>Unlock hassle-free education loan assistance with EpiCred!</p>
          <div className='flex gap-6 xl:justify-between lg:pt-8'>
            <div className='flex gap-2 items-center text-nowrap'>
              <Image src="/banks-logo/percent.svg" alt='' width={36} height={36} />
              <div>
                <p className='font-bold lg:text-base text-xs'>Interest Rates</p>
                <p className=' lg:text-xs text-[10px] '>Starting from 9.03%</p>
              </div>
            </div>
            <div className='flex gap-2 items-center text-nowrap'>
              <Image src="/banks-logo/ruppee.svg" alt='' width={36} height={36} />
              <div>
                <p className='font-bold lg:text-base text-xs '>Service Charge</p>
                <p className='  lg:text-xs text-[10px] '>Free of Cost</p>
              </div>
            </div>
            <div className='flex gap-2 items-center text-nowrap'>
              <Image src="/banks-logo/margin.svg" alt='' width={36} height={36} />
              <div>
                <p className='font-bold lg:text-base text-xs '>Margin Money</p>
                <p className='  lg:text-xs text-[10px]'>7%</p>
              </div>
            </div>
          </div>
          <div className='flex gap-10 lg:mt-12'>
            <button
              className="shin bg-white border-gradient p-2 w-[160px] sm:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
            >
              <div className="text-gradient">Check Eligibility</div>
            </button>

            <button
              className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


export default page
