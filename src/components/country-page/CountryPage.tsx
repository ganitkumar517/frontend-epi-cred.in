import Image from 'next/image'
import React from 'react'
import Unitedflag from '../../../public/country-page/unitedflag.svg'

const Countrypage = ({ name, image }: { name: string, image: string }) => {
  return (
    <div className="bg-white flex flex-col gap-16 py-20"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex justify-between lg:mx-20 md:mx-16 mx-4 gap-4'>
        <div className='lg:space-y-10 space-y-4 '>
          <h1 className='font-bold text-2xl lg:text-[36px] text-gradient text-gradient whitespace-nowrap'>{name}</h1>
          <p className='text-normal text-[#3A3A3A] lg:text-2xl text-sm text-justify max-w-[600px]'>Explore how you can get education loan for {name} and what are its benefits?</p>
        </div>
        <Image src={image} alt="bank-logo" className='rounded-lg' height={220} width={294} style={{ boxShadow: '0px 12px 48px 0px #00000040' }} />
      </div>

    </div>
  )
}

export default Countrypage
