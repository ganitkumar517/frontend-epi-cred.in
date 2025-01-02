import React from 'react'

const Banner = () => {
  return (
    <div  className="bg-white flex flex-col py-10 justify-center items-center text-center"
    style={{ backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg" }}>
      <h1 className='text-[#3A3A3A] font-bold text-3xl sm:text-4xl py-2'>Join Us</h1>
      <p className='text-[#3A3A3A] lg:px-52 sm:px-24 px-12 text-sm sm:text-base'>In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface without relying on meaningful content. Lorem ipsum may be used as a placeholder before final copy is available</p>
      <div className="flex xs:flex-row  flex-col gap-4 mt-10">

          <button
            className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
          >
            Join the Team
          </button>
          <button
            className="shin bg-white border-gradient p-2 w-[160px] sm:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
          >
            <div className="text-gradient">Culture</div>
          </button>
        </div>
    </div>
  )
}

export default Banner
