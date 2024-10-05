import Image from 'next/image'
import React from 'react'
import Unitedflag from '../../../public/country-page/unitedflag.svg'

const Countrypage = ({ name, image }: { name: string, image: string }) => {
  return (
    <div className="bg-white flex flex-col gap-20 py-20"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex justify-between mx-20'>
        <div className='space-y-10'>
          <h1 className='font-bold text-5xl text-gradient text-gradient'>{name}</h1>
          <p className='text-normal text-[24px]'>Explore how you can get education loan for {name} and what are its benefits?</p>
        </div>
        <Image src={image} alt="flag" className='rounded-lg shadow-2xl' height={350} width={250} />
      </div>

    </div>
  )
}

export default Countrypage
