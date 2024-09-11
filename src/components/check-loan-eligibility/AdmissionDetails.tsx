import React from 'react'

const AdmissionDetails = ({onNext}:{onNext: ()=> void}) => {
  return (
    <div className='flex flex-col  items-center'>
        <div className='flex gap-56 '>
        <div className='flex flex-col gap-6 py-4'>
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Country</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div>
        <form className="">
           <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Course</label>
           <select  className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
             <option selected>Select Course</option>
             <option value="male"> UG</option>
             <option value="female">PG</option>
           </select>
        </form>
        <form className="">
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Target Intake</label>
            <select  className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
              <option selected>Select Target</option>
              <option value="male"> Male</option>
              <option value="female">Female</option>
            </select>
        </form>
        </div>
        <div className='flex flex-col gap-6 py-4'>
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">University</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div>  
        <form className="">
           <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Admission Status</label>
           <select  className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
             <option selected>Select Status</option>
             <option value="male"> Male</option>
             <option value="female">Female</option>
           </select>
        </form> 
        </div>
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

export default AdmissionDetails
