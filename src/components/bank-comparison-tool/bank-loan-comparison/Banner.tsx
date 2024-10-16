import Image from 'next/image'
import React from 'react'
import Bank from '../../../../public/bank-logo/bank.svg'

const Banner = () => {
  return (
    <div className="bg-white flex flex-col  pt-10"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex justify-between md:mx-16 lg:mx-24 sm:mx-10 mx-4 '>
        <div className='flex flex-col gap-4'>
          <h1 className='font-bold lg:text-6xl md:text-3xl text-2xl text-gradient text-gradient'>Bank Comparison</h1>
          <p className='text-normal lg:text-2xl  sm:text-lg text-sm text-[#020238]'>This is just an sop generator which generates the<br /> SOP for the users.</p>
        </div>
        <Image src={Bank} alt="bank" className='lg:w-[250px] md:w-[180px] sm:w-[130px] w-[100px]' height={370} width={350} />
      </div>

    </div>
  )
}

export default Banner