import Image from 'next/image'
import React from 'react'
import Person from '../../../public/calculator/person.svg'

const About = () => {
  return (
    <div className="bg-white flex flex-col  py-10 h-[430px]"
    style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
        <div className='flex justify-center gap-20 mx-20'>
            <div className='space-y-10 pt-7'>
      <h1 className='font-bold text-6xl text-gradient text-gradient'>EMI Calculator</h1>
      <p className='text-normal text-[30px]'>This is an EMI Calculator for the easy calculation of<br/> monthly EMIs.</p>
            </div>
            <Image src={Person} alt="flag" className='rounded-lg ' height={330} width={330}/>
        </div>
        
    </div>
  )
}

export default About
