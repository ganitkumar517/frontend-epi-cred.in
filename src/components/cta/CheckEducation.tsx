import React from 'react'

const CheckEducation = () => {
  return (
    <div className="w-[288px] h-[277px] rounded-[8px] bg-white border-t-[5px] border-t-[#4479CE] opacity-100 p-4 flex flex-col justify-between">
      <div className='flex flex-col gap-4'>
        <h3 className="text-sm  text-[#0F172A]">
          Check <span className="font-semibold">Education Loan Offers</span> Online
        </h3>
        <div className="">
          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full h-12 rounded-[6px] border border-[#CBD5E1] px-4 text-[#0F172A] placeholder:text-[#64748B] outline-none focus:ring-2 focus:ring-[#4479CE] focus:border-[#4479CE]"
          />
          <p className=" text-[12px] text-[#94A3B8]">
            Don’t worry, this will not affect your credit score. 
            
          </p>
        </div>
        <p className=" text-[10px] leading-5 text-[#0F172A]">
          By submitting this from, you have read and agree to the
          <span className="ml-1 text-[#02347D] underline cursor-pointer">Credit Report Terms of Use</span>, Terms of Use &
          <span className="ml-1 text-[#02347D] underline cursor-pointer">Privacy Policy</span>
        </p>
     
      <button
        type="button"
        className="w-full  rounded-[8px] bg-[#02347D] text-white text-base py-4 font-semibold flex items-center justify-center gap-3"
      >
        Apply Now <span aria-hidden>→</span>
      </button>
      </div>
    </div>
  )
}

export default CheckEducation