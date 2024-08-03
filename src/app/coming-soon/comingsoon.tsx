import React from 'react'
import Coming from '../../../public/services/coming.svg'
import Image from 'next/image'


const ComingSoon = () => {
  return (
    <div
      className="bg-white flex flex-col gap-20 py-10 relative h-screen"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className='flex flex-col justify-center items-center '>
      <Image src={Coming} alt='banner' height={360} width={630} />
      <button className="shin bg-custom-effect p-3 px-9 rounded-10 mt-16 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom">
            Go Back
          </button>
      </div>
      <p className='flex justify-end px-2 py-2'>Powered by  < span className='text-blue-400 px-2 font-semibold'>Edutech EpiScholar</span></p>
    </div>
  )
}

export default ComingSoon
