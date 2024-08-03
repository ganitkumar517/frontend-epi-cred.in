import React from 'react'
import ErrorScreen from '../../../public/services/errorscreen.svg'
import Image from 'next/image'


const Error = () => {
  return (
    <div
      className="bg-white flex flex-col gap-20 py-10 relative h-screen"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className='flex flex-col justify-center items-center  '>
      <Image src={ErrorScreen} alt='banner' height={380} width={420} />
      <p className='font-semibold text-3xl py-2'>Something went wrong.</p>
      <p className='text-[#6B6B6B] py-2'>Sorry, we cannot find the page that you are looking for.</p>
      <button className="shin bg-custom-effect p-3 px-9 rounded-10 mt-6 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom">
            Go Back
          </button>
      </div>
      <p className='flex justify-end px-2 py-2 text-'>Powered by  < span className='text-blue-400 px-2 font-semibold'>Edutech EpiScholar</span></p>
    </div>
  )
}

export default Error
