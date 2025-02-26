'use client'
import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import ClaimFormDialog from '../explore-more/ClaimFormDialog'

const BannerPage = dynamic(() => import('./BannerPage'))
// const Nav = dynamic(() => import('../common/Nav'))
const Challenges = dynamic(() => import('./Challenges'))
const Country = dynamic(() => import('./Country'))
const Lenders = dynamic(() => import('./Lenders'))
const HowApply = dynamic(() => import('./HowApply'))
const Mission = dynamic(() => import('./Mission'))
const YoutubeSection = dynamic(() => import('./YoutubeSection'))
const WhyChoose = dynamic(() => import('./WhyChoose'))
const TryOut = dynamic(() => import('./TryOut'))
const FooterSection = dynamic(() => import('./FooterSection'))
const Testimonials = dynamic(() => import('./Testimonials'))

export default function page() {
     const [isDialogOpen, setDialogOpen] = useState(false);

    const handleButtonClick = () => {
        setDialogOpen(true);
    };

    const handleFormClose = () => {
        setDialogOpen(false);
    };
    return (
        <div className='min-w-80'>
            <div className=''>
            <div className='h-8 w-[100%] bg-[#02347D] text-white font-bold md:text-base text-[10px] whitespace-nowrap flex justify-center items-center fixed z-20 '>Need Help? Talk to us at <span className='cursor-pointer px-1 underline whitespace-nowrap' onClick={() => window.location.href = 'tel:+918968839609'}>+91 8968839609 </span>  Or <span className='cursor-pointer px-1 underline whitespace-nowrap' onClick={handleButtonClick}>Request a Callback?</span> </div>
                <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize="Request Callback"
                    leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}

                />
                <div className='pt-8'>

                <BannerPage />
                </div>
                <Challenges />
                <Country />
                <Lenders />
                <HowApply />
                <Mission />
                <YoutubeSection />
                <WhyChoose />
                <Testimonials />
                <TryOut />
            </div>
            <FooterSection />
        </div>
    )
}
