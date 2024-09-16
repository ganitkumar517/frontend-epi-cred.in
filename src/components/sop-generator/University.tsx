import React from 'react'
import Image from 'next/image'
import Universitys from '../../../public/tools/university.svg'

const University = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className='flex flex-col  py-16 pl-80 '>
        <div className='' >
        <div className='flex gap-32 '>
            <div className='flex gap-2'>
                <h1 className='text-4xl text-[#020238] font-bold'>University</h1>
                <Image src={Universitys} alt=""/>
            </div>
            <p className='text-[#DA00FF] text-base pl-12 pt-2 font-semibold'>Step 1 <span className='text-[#E6E6E6]'>of 4</span> </p>
        </div>
        <form className='flex flex-col gap-6 py-8'>
            <div>
              <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Country</label>
              <input type="text" id="Country" placeholder='Enter country where you going' className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
              <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">University/College Name</label>
              <input type="text" id="University" placeholder='Enter your desired college name' className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
              <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Program Name</label>
              <input type="text" id="Program" placeholder='Enter the name of your program' className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
              <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Your Full Name</label>
              <input type="text" id="full_name" placeholder='Enter your full name' className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
              <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Your Email</label>
              <input type="text" id="Email" placeholder='Enter your email here' className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
        </form>
        </div>
        <div className='flex justify-center items-center '>
        <button
                className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
                 onClick={onNext}
               >
                 Next
               </button>
        </div>
    </div>
  )
}

export default University




      
