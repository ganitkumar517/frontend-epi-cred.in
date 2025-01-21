import React from 'react'

export default function TryOut() {
    return (
        <div className='lg:pt-[50px] lg:pb-16 py-10 px-4 lg:px-72 flex flex-col gap-11 bg-[#EBEDF0]'>
            <div className='text-2xl md:text-4xl font-bold text-center'>Try out for <span className='text-gradient'>Free</span></div>

            <div className='flex items-center gap-6 flex-col md:flex-row justify-between'>
                <div>
                    <button
                        className="rounded-full px-9 max-w-[320px] font-bold text-white py-3 "
                        style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                        onClick={() => window.location.href = "/education-loan-emi-calculator"}
                    >
                        Education Loan EMI Calculator
                    </button>
                </div>
                <div>
                    <button
                        className="rounded-full max-w-[320px] px-8 font-bold text-white py-3 "
                        style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                        onClick={() => window.location.href = "/cost-of-studying-abroad"}
                    >
                        Cost of Study Abroad Calculator
                    </button>
                </div>
            </div>
        </div>
    )
}
