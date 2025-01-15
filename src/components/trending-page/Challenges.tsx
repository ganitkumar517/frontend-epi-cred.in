import React from 'react'
import ErrorIcon from '@mui/icons-material/Error';
export default function Challenges() {
    return (
        <div className='pb-16 pt-[50px] ' style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}>
            <div className='flex flex-col gap-8 justify-center items-center'>
                <h2
                    className="text-5xl font-bold text-center h-20"
                    style={{
                        background: 'linear-gradient(90deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    We understand your challenges...
                </h2>
                <div className='grid grid-cols-2 gap-y-2 gap-x-[200px] justify-between px-16'>
                    <p className='flex items-center gap-2'>
                        <ErrorIcon className='text-primary-300' /> <span className='text-[26px] leading-[120%] text-white'>Confusion over multiple loan options</span>
                    </p>

                    <p className='flex items-center gap-2'>
                        <ErrorIcon className='text-primary-300' /> <span className='text-[26px] leading-[120%] text-white'>Complex documentation & lengthy processes</span>
                    </p>
                    <p className='flex items-center gap-2'>
                        <ErrorIcon className='text-primary-300' /> <span className='text-[26px] leading-[120%] text-white'>High interest rates & hidden charges</span>
                    </p>
                    <p className='flex items-center gap-2'>
                        <ErrorIcon className='text-primary-300' /> <span className='text-[26px] leading-[120%] text-white'>Lack of guidance on loan eligibility</span>
                    </p>
                </div>
                <p className='text-[#F3ABFF] italic text-xl font-light text-center px-20'>“ We believe no student should give up on their dreams due to financial barriers. We simplify the loan process, connect you with trusted lenders, and help you save more. Let’s solve these challenges together! “</p>
                <button className='rounded-full bg-white py-3 px-8 mt-6 font-bold' style={{ boxShadow: '0px 6px 32px 0px rgba(255, 255, 255, 0.40)' }}>Get Free Loan Advice</button>
            </div>
        </div>
    )
}
