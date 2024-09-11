import React from 'react'

const FinancialDetails = () => {
  return (
    <div className='flex flex-col  items-center'>
        <div className='flex gap-56 '>
        <div className='flex flex-col gap-6 py-4'>
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Loan Amount</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div>        
        <form className="">
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Loan Type</label>
            <select  className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
              <option selected></option>
              <option value="male"> Male</option>
              <option value="female">Female</option>
            </select>
        </form>
        </div>
        <div className='flex flex-col gap-6 py-4'>
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Loan Tenure</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div>  
        <div>
            <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Co-applicant Income</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2 "  required />
        </div> 
        <form className="">
           <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Collateral Type</label>
           <select  className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
             <option selected></option>
             <option value="male"> Male</option>
             <option value="female">Female</option>
           </select>
        </form> 
        </div>
        </div>
        <button
            className="shin bg-custom-effect p-2 w-[310px] text-xl rounded-10 mt-16 mr-8 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
          >
            Submit
          </button>
      
    </div>
  )
}

export default FinancialDetails
