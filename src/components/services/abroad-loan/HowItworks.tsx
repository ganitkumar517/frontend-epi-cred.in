import React from 'react'
import Image from 'next/image'
import HowItWork from '../../../../public/services/how-it-works.svg'



const HowItWorks = () => {

   
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
          <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>How it<span className='text-gradient'> Works?</span> </h1>
          <p className='text-xl text-[#3A3A3A] px-36'>We Compare, You Choose</p>
        <div className='flex py-10'>
  <Image
    src={HowItWork}
    alt=""
    width={916}
    height={386}
    className='py-3 '
  />
 
</div>
    </div>
  )
}

export default HowItWorks
