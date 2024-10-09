import React from 'react'

const ReadyApply = () => {
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
            <h1 className='text-3xl text-[#3A3A3A] font-bold'>
               Ready To 
                <span className='text-gradient'> Apply?</span>
            </h1>
            <p className='text-xl text-[#3A3A3A] pt-3 px-36'>Start Your Loan Journey Today</p>

            <div className='py-5 px-36'>
                
                <p className='text-xl text-[#3A3A3A] py-4'>Use our Loan Offer Comparison Tool to find the best education loan for your future.</p>
            </div>
            <button className="shin bg-custom-effect p-3 px-9 rounded-10 mt-12 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom" >
              Loan Offer Comparison Tool
            </button>
        </div>
  )
}

export default ReadyApply
