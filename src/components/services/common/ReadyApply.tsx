import React from 'react'

const ReadyApply = () => {
  return (
    <div className='flex flex-col justify-center items-center py-16 px-4 md:px-8'>
      <h1 className='text-2xl sm:text-3xl md:text-4xl text-[#3A3A3A] font-bold text-center'>
        Ready To <span className='text-gradient'>Apply?</span>
      </h1>
      <p className='text-base sm:text-lg md:text-xl text-[#3A3A3A] pt-3 text-center px-6 sm:px-12 md:px-36'>
        Start Your Loan Journey Today
      </p>

      <div className='py-4 md:py-5 px-4 sm:px-12 md:px-36'>
        <p className='text-sm sm:text-base md:text-xl text-[#3A3A3A] py-4 text-center italic'>
          Use our Loan Offer Comparison Tool to find the best education loan for your future.
        </p>
      </div>

      <button className="shin bg-custom-effect p-3 px-6 sm:px-9 rounded-10 mt-6 sm:mt-8 md:mt-12 text-white font-bold   hover:scale-105 transition-custom" onClick={() => window.location.href = "https://www.epicred.in/compare-loan-offers"}>
        Loan Offer Comparison Tool
      </button>
    </div>
  )
}

export default ReadyApply
