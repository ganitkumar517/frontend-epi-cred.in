import Image from 'next/image'
import React from 'react'
import CurrencyConverter from '../../../public/services/currency-converter.svg'

const Banner = () => {
  return (
    <div className="bg-white flex flex-col  py-20"
    style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
        <div className='flex justify-between md:mx-16 lg:mx-24 sm:mx-10 mx-4'>
            <div className='flex flex-col gap-4'>
      <h1 className='font-bold lg:text-6xl md:text-3xl text-2xl text-gradient text-gradient'>Currency Converter</h1>
      <p className='text-normal lg:text-2xl  sm:text-lg text-sm text-[#020238]'>This is just an sop generator which generates the SOP for the users.</p>
            </div>
            <Image src={CurrencyConverter} alt="flag" className='lg:w-[250px] md:w-[180px] sm:w-[130px] w-[100px]' height={350} width={250}/>
        </div>
        
    </div>
  )
}

export default Banner