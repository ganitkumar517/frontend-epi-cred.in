import Image from 'next/image'
import React from 'react'

const Advantage = () => {
  return (
    <div className='pb-12'>
      <div className='flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-0 justify-center items-center xl:px-24 px-4'>
        <div className='bg-[#F5F6F7] border-gradient flex flex-col justify-center items-center md:w-[490px] md:p-9 p-5 !rounded-3xl'>
         <p className='md:text-base text-sm '>You can adjust the repayment plan of an education loan based on your financial situation.</p>
        </div>
        <div className='bg-[#F5F6F7] border-gradient flex flex-col justify-center items-center md:w-[490px] md:p-9 p-5 !rounded-3xl'>
         <p className='md:text-base text-sm '>A student loan for studying abroad covers multiple expenses like tuition fees and living costs.</p>
        </div>
      </div>
      <div className='flex justify-center items-center'>

      <Image src='/refer-earn/content.png' alt='' width={800} height={350} className='hidden lg:block' />
      <Image src='/refer-earn/circle.png' alt='' width={290} height={290}  className='lg:hidden py-3'/>
      </div>
      <div className='flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-0 justify-center items-center xl:px-24 px-4'>
        <div className='bg-[#F5F6F7] border-gradient flex flex-col justify-center items-center md:w-[490px] md:p-9 p-5 !rounded-3xl'>
         <p className='md:text-base text-sm '>Repaying your education loan on time improves your credit score, making it easier to get future loans.</p>
        </div>
        <div className='bg-[#F5F6F7] border-gradient flex flex-col justify-center items-center md:w-[490px] md:p-9 p-5 !rounded-3xl'>
         <p className='md:text-base text-sm '>You can focus on your studies and career growth instead of worrying about financial constraints</p>
        </div>
      </div>
    </div>
  )
}

export default Advantage
