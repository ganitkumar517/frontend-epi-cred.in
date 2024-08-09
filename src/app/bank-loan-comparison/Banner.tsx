import Image from 'next/image'
import React from 'react'
import Bank from '../../../public/bank-logo/bank.svg'

const Banner = () => {
  return (
    <div className="bg-white flex flex-col  pt-10"
    style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
        <div className='flex justify-between mx-32 '>
            <div className='space-y-8 mt-10'>
      <h1 className='font-bold text-5xl text-gradient text-gradient'>Bank Comparison</h1>
      <p className='text-normal text-[24px]'>This is just an sop generator which generates the<br/> SOP for the users.</p>
            </div>
            <Image src={Bank} alt="bank" className='' height={370} width={350}/>
        </div>
        
    </div>
  )
}

export default Banner