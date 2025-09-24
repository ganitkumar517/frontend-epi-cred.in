'use client'

import React, { useEffect, useState } from 'react'
import SpinContent from './SpinContent'
import BestDeals from './BestDeals'
import ExploreScholarship from './ExploreScholarship'
import ExploreChat from './ExploreChat'
import FAQ from '../home/FAQ'
import BookSession from '../home/BookSession'
import Nav from '../common/Nav'
import ClaimFormDialog from './ClaimFormDialog'
import Confetti from "react-confetti";
import FooterSection from './FooterSection'
import Footer from '../common/Footer'



export default function page() {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);


    const handleButtonClick = () => {
        setDialogOpen(true);
    };

    const handleFormClose = () => {
        setDialogOpen(false);
    };



    const handleWhatsAppClick = () => {
        const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
        window.location.href = whatsappMessage;
    };

    return (
        <div>
            <div className='home-page'>
                <div className='h-8 w-[100%] bg-[#02347D] text-white font-bold md:text-base text-[10px] whitespace-nowrap flex justify-center items-center fixed z-10 '>Need Help? Talk to us at <span className='cursor-pointer px-1 underline whitespace-nowrap' onClick={() => window.location.href = 'tel:+918968839609'}>+91 8968839609 </span>  Or <span className='cursor-pointer px-1 underline whitespace-nowrap' onClick={handleButtonClick}>Request a Callback?</span> </div>
                <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize="Request Callback"
                    onClickName='Explore more Page Request Callback'
                    leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}

                />
                <SpinContent setShowConfetti={setShowConfetti} />
                <BestDeals />
                <ExploreScholarship />
                <ExploreChat />
                {/* <FAQ topic='home-page' /> */}
                <BookSession />
                {showConfetti && (
                    <div className="fixed top-0 left-0 w-full h-full z-[100003] pointer-events-none">
                        <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={300} />
                    </div>
                )}
            </div>
            <FooterSection />
            {/* <Footer /> */}
        </div>

    )
}
