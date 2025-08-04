import React from 'react'
import Spiral from './testimonials/Spiral'

export default function StudentTestimonials() {
    return (
        <div className='py-10 lg:py-0 overflow-y-hidden'>
            <div className='py-10 lg:py-16 px-4 lg:px-20 flex flex-col gap-8'>

                <h2 className='lg:text-3xl md:text-2xl text-base font-bold text-center'>Trusted by 1,000+  <h2 className='text-gradient ml-2 inline'>Indian Student</h2></h2>
                <p className='text-center text-[10px] md:text-base'>Since 2023, EpiCred, India’s trusted education loan marketplace, connects students with the right lenders to help them save more. We simplify the process, offering no-collateral loans and negotiating the best deals—at no cost to you. Our goal is simple: no student should ever give up on their dreams due to financial challenges.</p>
            </div>
            <div className='lg:scale-100 md:scale-75 scale-[.65] -mt-80 md:-mt-40 lg:mt-0'>
                <Spiral />
            </div>
        </div>
    )
}