import React from 'react'

const NeedHelp = () => {
  return (
    <div className="w-[288px]  rounded-[8px] bg-white  overflow-hidden flex flex-col">
      <div className="w-full bg-[#FAEBFF] px-4 py-3 text-center">
        <h3 className="text-sm font-semibold ">Need Help in Education Loan?</h3>
      </div>
      <div className="p-4 flex-1 flex flex-col gap-4">
        <div>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Name"
              className="w-full h-12 rounded-[6px] border border-[#CBD5E1] px-4 text-[#0F172A] placeholder:text-[#64748B] outline-none focus:ring-2 focus:ring-[#4479CE] focus:border-[#4479CE]"
            />
            <input
              type="email"
              placeholder="Email ID"
              className="w-full h-12 rounded-[6px] border border-[#CBD5E1] px-4 text-[#0F172A] placeholder:text-[#64748B] outline-none focus:ring-2 focus:ring-[#4479CE] focus:border-[#4479CE]"
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              className="w-full h-12 rounded-[6px] border border-[#CBD5E1] px-4 text-[#0F172A] placeholder:text-[#64748B] outline-none focus:ring-2 focus:ring-[#4479CE] focus:border-[#4479CE]"
            />
          </div>
          <p className=" text-[10px] leading-5 text-[#0F172A]">
          By submitting this from, you have read and agree to the
          <span className="ml-1 text-[#02347D] underline cursor-pointer">Credit Report Terms of Use</span>, Terms of Use &
          <span className="ml-1 text-[#02347D] underline cursor-pointer">Privacy Policy</span>
        </p>
        </div>
        <button
        type="button"
        className="w-full   rounded-[8px] bg-[#02347D] text-white text-base py-4 font-semibold flex items-center justify-center gap-3"
      >
        Apply Now <span aria-hidden>→</span>
      </button>
      </div>
    </div>
  )
}

export default NeedHelp