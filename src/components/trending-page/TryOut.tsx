import React from 'react'

export default function TryOut() {
    return (
        <div className='pt-[50px] pb-16 px-72 flex flex-col gap-11 bg-[#EBEDF0]'>
            <div className='text-4xl font-bold text-center'>Try out for <span className='text-gradient'>Free</span></div>

            <div className='flex items-center justify-between'>
                <button
                    className="rounded-full px-8 w-[320px] font-bold text-white py-3 "
                    style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                >
                    EMI Calculator
                </button>
                <button
                    className="rounded-full w-[320px] px-8 font-bold text-white py-3 "
                    style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                >
                    Cost of Study Abroad Calculator
                </button>
            </div>
        </div>
    )
}
