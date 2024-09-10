import Image from 'next/image'
import React from 'react'
import Information from "../../../public/tools/information.svg"

const GeneralInformation = () => {
    return (
        <div className='flex flex-col justify-center  py-12'>
          <div className='flex gap-3 px-64 py-3'> 
    <h1 className='text-4xl text-[#02347D] font-bold'>General Information</h1>
    <Image src={Information} alt="gen inform" />
          </div>
        <div className='flex justify-center gap-24'>
           
            <div>
             
                <form className='flex flex-col gap-6 py-4'>
                <div>
                <label  className="block mb-2 text-base font-sarabun text-[#02347D]">Full Name</label>
                <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
            <label  className="block mb-2 text-base font-sarabun text-[#02347D]">Mobile Number</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div>
            
           
        <form className="">
  <label  className="block  mb-2 text-base font-sarabun text-[#02347D] ">Target Year</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
    <option selected>Select year</option>
    <option value="male"> 2023</option>
    <option value="female">2024</option>
  </select>
</form>
       
        <form className="">
  <label  className="block mb-2 text-base font-sarabun text-[#02347D] ">Target Course</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
    <option selected>Select Course</option>
    <option value="MBA"> MBA</option>
    <option value="MCA">MCA</option>
     <option value="BTECH">BTECH</option>
      <option value="BCA">BCA</option>
  </select>
</form>
            <div className="flex   pt-6">
      
    </div>
            </form>
        </div>
        <div>
            <form className='flex flex-col gap-6 py-4'>
            <div>
            <label  className="block mb-2 text-base font-sarabun text-[#02347D]">Email</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 " placeholder='rahulsharma45@gmail.com' required />
        </div>
            <form className="max-w-sm mx-auto">
  <label  className="block mb-2 text-base font-sarabun text-[#02347D] ">Gender</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-3">
    <option selected>Select Gender</option>
    <option value="male"> Male</option>
    <option value="female">Female</option>
  </select>
</form>
<form className="max-w-sm mx-auto">
  <label  className="block mb-2 text-base font-sarabun text-[#02347D] ">Target Country</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-3">
    <option selected>Select Country</option>
    <option value="male"> India</option>
    <option value="female">USA</option>
  </select>
</form>
        <form className="max-w-sm mx-auto">
  <label  className="block mb-2  text-base font-sarabun text-[#02347D] ">Looking for scholarship before education loan?</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-3">
    <option selected>Select course</option>
    <option value="male"> Male</option>
    <option value="female">Female</option>
  </select>
</form>

            </form>
        </div>
    </div>
    </div>


)
}

export default GeneralInformation