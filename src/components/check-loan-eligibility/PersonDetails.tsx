import React from 'react'
import Image from 'next/image'
import IndianFlag from '../../../public/services/indian-flag.svg'
import ArrowDropDownSharpIcon from '@mui/icons-material/ArrowDropDownSharp';

const PersonDetails = ({onNext}:{onNext: ()=> void}) => {
  return (
    <div className='flex flex-col justify-center items-center'>
       <form className='flex flex-col gap-6 py-4'>
            <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Name</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div>
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Email</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 " placeholder='rahulsharma45@gmail.com' required />
        </div>
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Mobile Number</label>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  w-[350px] h-[50px] outline-none px-2 ">
              <Image src={IndianFlag} alt="flag" width={30} height={30}/>
              <button><ArrowDropDownSharpIcon/> +91</button>
            <input type="text" id="first_name"  className='outline-none' required />
            </div>
        </div>
        </form>
        <div className="flex   pt-6">
        <div className="flex items-center h-5">
        <input id="remember" type="checkbox" value="" className="w-5 h-5 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800" required />
        </div>
        <label  className="ms-2 text-base font-medium text-gray-900 dark:text-gray-300">I Agree with the <a href="#" className="text-[#02347D] hover:underline dark:text-blue-500">terms and conditions</a>.</label>
    </div>
    <button
            className="shin bg-custom-effect p-2 w-[310px] text-xl rounded-10 mt-16  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
         onClick={onNext}
         >
            Next
          </button>
    </div>
  )
}

export default PersonDetails
