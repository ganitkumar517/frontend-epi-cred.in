import React from 'react'
import Image from 'next/image'
import StepWork1 from '../../../../public/services/step-work1.svg'
import StepWork2 from '../../../../public/services/step-work2.svg'
import StepWork3 from '../../../../public/services/step-work3.svg'
import StepWork4 from '../../../../public/services/step-work4.svg'


const HowItWorks = () => {

   
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
          <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>How it<span className='text-gradient'> Works?</span> </h1>
          <p className='text-xl text-[#3A3A3A] px-36'>We Compare, You Choose</p>
          <div className='flex py-10'>
          <Image
              src={StepWork1}
              alt=""
              width={243}
              height={326}
              className='py-3 '
            />
             <Image
              src={StepWork2}
              alt=""
              width={243}
              height={326}
              className='py-3 '
            />
             <Image
              src={StepWork3}
              alt=""
              width={243}
              height={326}
              className='py-3 '
            />
             <Image
              src={StepWork4}
              alt=""
              width={243}
              height={326}
              className='py-3 '
            />
        </div>
    </div>
  )
}

export default HowItWorks
