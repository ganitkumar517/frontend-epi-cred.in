import Image from 'next/image'
import React from 'react'
import HowApplyImage from '../../../public/explore-more/how-apply.svg'
export default function WhyChoose() {
    return (
        <div style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} className='pb-16 pt-[50px] px-20 flex gap-16 flex-col'>
            <h3 className='text-[40px] font-bold leading-10 text-white text-center'>How to Apply ?</h3>
            <div className='flex justify-between items-center'>
                <div className='grid grid-cols-2 gap-4'>
                    <div className='h-20 w-60 rounded-lg bg-warning-50 flex justify-center items-center text-center'>Compare 15+ lenders, save big</div>
                    <div className='h-20 w-60 rounded-lg bg-warning-50 flex justify-center items-center text-center'>No hidden charges, 100% transparency</div>
                    <div className='h-20 w-60 rounded-lg bg-warning-50 flex justify-center items-center text-center'>Fast approvals, hassle-free process</div>
                    <div className='h-20 w-60 rounded-lg bg-warning-50 flex justify-center items-center text-center'>Loans with flexible repayment</div>
                </div>
                <div className='flex flex-col justify-center items-center gap-12'>
                    <p className='text-xl text-white'>Non collateral loans upto INR 1.5 crore starting at 9.25%</p>
                    <button className='rounded-full max-w-[250px] bg-white py-3 px-6 font-bold' style={{ boxShadow: '0px 6px 32px 0px rgba(255, 255, 255, 0.40)', background: 'linear-gradient(90deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)' }}>Check loan eligibility</button>
                </div>
            </div>
        </div>
    )
}
