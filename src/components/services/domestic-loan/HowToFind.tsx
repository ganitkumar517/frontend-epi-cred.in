import React from 'react'
import Image from 'next/image'
import HowToFinds from '../../../../public/services/How-to-find.svg'



const HowToFind = () => {

   
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
          <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>How to Use Our Marketplace to Find a <span className='text-gradient'>Domestic Education Loan</span> </h1>
          <p className='text-xl text-[#3A3A3A] px-36'>We Compare, You Choose</p>
        <div className='flex py-10'>
  <Image
    src={HowToFinds}
    alt=""
    width={1140}
    height={426}
    className='py-3 '
  /> 
</div>
    </div>
  )
}

export default HowToFind
