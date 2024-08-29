import Image from 'next/image'
import React from 'react'
import Founder from '../../../public/country-image/Founder.svg'
import Founders from '../../../public/country-image/Founders.svg'

const Speakers = () => {
  return (
    <div className='flex flex-col  mt-16' >
        <h1 className='flex justify-start px-20 text-gradient font-bold text-[48px]'>Speakers</h1>
        <div className='flex '>
      <div className="w-full  px-20 pt-10">
    <div className="relative  mb-32 max-w-sm mx-auto mt-24">
        <div className="rounded overflow-hidden shadow-md bg-[#02347D] pb-24">
            <div className="absolute -mt-20 w-full flex justify-center">
                <div className="h-32 w-32">
                    <Image src={Founder} alt="" className="rounded-full object-cover h-full w-full shadow-md" />
                </div>
            </div>
            <div className="px-6 mt-16 pt-2">
                <h1 className="font-bold text-[30px] text-white text-center mb-1">Prabhnoor Singh</h1>
                <p className="text-white text-[16px] text-center">Founder & CEO, EpiCred</p>
            </div>
        </div>
    </div>
</div>
<div className="w-full  px-10 pt-10">
    <div className="relative  mb-32 max-w-sm mx-auto mt-24">
        <div className="rounded overflow-hidden shadow-md bg-[#02347D] pb-24">
            <div className="absolute -mt-20 w-full flex justify-center">
                <div className="h-32 w-32">
                <Image src={Founders} alt="" className="rounded-full object-cover h-full w-full shadow-md" />
                </div>
            </div>
            <div className="px-6 mt-16 pt-2">
                <h1 className="font-bold text-[30px] text-white text-center mb-1">Simran Jakhar</h1>
                <p className="text-white text-[16px] text-center">Co-Founder, EpiCred</p>
            </div>
        </div>
    </div>
</div>

        </div>
    </div>
  )
}

export default Speakers