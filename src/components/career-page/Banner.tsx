'use client'
import React from 'react'
import { useRouter } from "next/navigation";

const Banner = () => {
  const router = useRouter();
  return (
    <div  className="bg-white flex flex-col py-10 justify-center items-center text-center"
    style={{ backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg" }}>
      <h1 className='text-[#3A3A3A] font-bold text-3xl sm:text-4xl py-2'>Join Us</h1>
      <p className='text-[#3A3A3A] lg:px-52 sm:px-24 px-12 text-sm sm:text-base'>Ready to shape the future with us? Join our dynamic team of innovators, creators, and problem-solvers. At Epicred, we value passion, collaboration, and growth. Be part of a culture where your ideas matter, and your career thrives. Let’s build something extraordinary together!</p>
      <div className="flex xs:flex-row  flex-col gap-4 mt-10">

          <button
            className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
            
          >
            Join the Team
          </button>
          <button
            className="shin bg-white border-gradient p-2 w-[160px] sm:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
            onClick={() => router.push("/about-us")}
          >
            <div className="text-gradient">Culture</div>
          </button>
        </div>
    </div>
  )
}

export default Banner
