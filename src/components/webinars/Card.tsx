import React from 'react'
import Image from 'next/image';
import CardPic from '../../../public/webinar/Card-pic.svg';


const Card = () => {
  return (
    <div className='flex justify-between px-20'>
        <div className='mt-20 pl-20 flex flex-col justify-center text-center items-center space-y-5'>
        <p className=' bg-[#E6E6E6] p-1 rounded-full w-[100px] text-[14px text-[#2B2B2B] text-center'>Presenter</p>
        <h1 className='text-[44px] text-[#3A3A3A]'>Meet <span className='text-gradient'>Simran</span></h1>
        <p className='text-[#3A3A3A] text-[20px]'>Co-Founder of <strong>EpiCred</strong></p>
        <button
            className="shin bg-custom-effect p-2 w-[180px] rounded-full mt-4  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            
          >
           Read About Simran
          </button>
        </div>
        <div>
        <Image src={CardPic} alt='webinar' height={500} width={600} className='scale-90 flex justify-center place-items-center  ' /> 
        </div>
      
    </div>
  )
}

export default Card
