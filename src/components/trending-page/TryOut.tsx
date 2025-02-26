import Link from 'next/link'
import React from 'react'

export default function TryOut() {
    return (
        <div className='lg:pt-[50px] lg:pb-16 py-10 px-4 lg:px-72 flex flex-col gap-11 bg-[#EBEDF0]'>
            <div className='text-2xl md:text-4xl font-bold text-center'>Try out for <span className='text-gradient'>Free</span></div>

            <div className='flex items-center gap-6 flex-col md:flex-row justify-between'>
                <div>
                    <Link
            href="/education-loan-emi-calculator" aria-label="Education loan emi calculator"
          >
            <button
              style={{
                background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
              }}
              className="relative   flex  max-w-80 px-9 py-3 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-80 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
            >
              <span className="relative z-10">Education Loan EMI Calculator</span>
            </button>
          </Link>
                </div>
                <div>
                    <Link href="/cost-of-studying-abroad" aria-label="cost of studying abroad">
                    <button
              style={{
                background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
              }}
              className="relative   flex  max-w-80 px-9 py-3 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-80 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
            >
              <span className="relative z-10">Cost of Study Abroad Calculator</span>
            </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
