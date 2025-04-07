import React from 'react'
import Image from 'next/image'
import EducationLoanForm from './EducationLoanForm'

const LandingPage = () => {
  return (
    <div className="h-full w-full pt-12" style={{ background: "linear-gradient(270deg, #D6BDFF 0%, #FFFFFF 100%)" }}>
      <div className='flex lg:flex-row flex-col justify-center lg:items-start items-center py-12 xl:px-24 lg:px-12 md:px-7 px-5 gap-20'>
      <div className='flex flex-col justify-center items-center gap-4'>
        <p className='xl:text-4xl md:text-3xl text-xl text-[#02347D] font-bold'>Secure the Best Education Loan for Study Abroad Journey</p>
        <div className='flex lg:flex-col md:flex-row  flex-col lg:gap-12 gap-5 mt-9 items-center'>
        <Image src='/icons/ad-page.svg' alt="ad-page" width={220} height={200} className='hidden md:block lg:w-[220px] lg:h-[200px] w-[150px]' />
            <div className='flex gap-4 items-center'>
            <Image src='/icons/loan-offer.svg' alt="ad-page" width={64} height={64} className='hidden md:block lg:w-[64px] lg:h-[64px] w-[50px] h-[50px]'/>
            <Image src='/icons/top-loan.svg' alt="ad-page" width={50} height={50} className='block md:hidden' />
            <div>
                <p className='lg:text-xl text-sm text-[#02347D] py-2 '>Top Loan Offers Tailored for You</p>
                <p className='lg:text-base text-xs'>Apply for multiple loans simultaneously and choose the best option that fits your needs.</p>  
            </div>
            </div>
            <div className='flex gap-4 items-center'>
            <Image src='/icons/time.svg' alt="ad-page" width={64} height={64} className='hidden md:block lg:w-[64px] lg:h-[64px] w-[50px] h-[50px]'/>
            <Image src='/icons/fast.svg' alt="ad-page" width={50} height={50} className='block md:hidden'/>
            <div>
                <p className='lg:text-xl text-sm text-[#02347D]  py-2 '>Fast & Effortless Loan Process</p>
                <p className='lg:text-base text-xs'>Receive expert guidance for a smooth and speedy loan approval with a higher success rate.</p>  
            </div>
            </div>
            <div className='flex gap-4 items-center'>
            <Image src='/icons/free.svg' alt="ad-page" width={64} height={64}  className='hidden md:block lg:w-[64px] lg:h-[64px] w-[50px] h-[50px]'/>
            <Image src='/icons/free-charge.svg' alt="ad-page" width={50} height={50} className='block md:hidden'/>
            <div>
                <p className='lg:text-xl text-sm text-[#02347D]  py-2 '>Completely Free Assistance</p>
                <p className='lg:text-base text-xs'>Benefit from the lowest interest rates and expert end-to-end support—at no cost to you!</p>  
            </div>
            </div>
        </div>
      </div>
      <div>
        <EducationLoanForm/>
      </div>
      </div>
    </div>
  )
}

export default LandingPage
