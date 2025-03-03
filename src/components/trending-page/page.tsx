"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import ClaimFormDialog from "../explore-more/ClaimFormDialog";
import Image from "next/image";
const Logo =
    "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg";
import MobileLogo from "../../../public/icons/mobile-logo.svg";

const BannerPage = dynamic(() => import("./BannerPage"));
// const Nav = dynamic(() => import('../common/Nav'))
const Challenges = dynamic(() => import("./Challenges"));
const Country = dynamic(() => import("./Country"));
const Lenders = dynamic(() => import("./Lenders"));
const HowApply = dynamic(() => import("./HowApply"));
const Mission = dynamic(() => import("./Mission"));
const YoutubeSection = dynamic(() => import("./YoutubeSection"));
const WhyChoose = dynamic(() => import("./WhyChoose"));
const TryOut = dynamic(() => import("./TryOut"));
const FooterSection = dynamic(() => import("./FooterSection"));
const Testimonials = dynamic(() => import("./Testimonials"));

export default function page() {
    const [isDialogOpen, setDialogOpen] = useState(false);

    const handleButtonClick = () => {
        setDialogOpen(true);
    };

    const handleFormClose = () => {
        setDialogOpen(false);
    };
    return (
        <div className="min-w-80">
            <div className="">
                <div className="md:h-16 h-auto w-full border-b bg-white text-black font-bold md:text-base text-[10px] whitespace-nowrap flex md:flex-row flex-col justify-between md:justify-between  items-center fixed z-20 px-4 md:px-8 py-2">
                    {/* Logo on the left */}
                    <a
                        href="/"
                        className="flex items-center space-x-3 rtl:space-x-reverse"
                    >
                        <Image
                            src={Logo}
                            alt="Logo"
                            width={142}
                            height={34}
                            layout="intrinsic"
                            className=""
                        />

                    </a>

                    {/* Centered text */}
                    <div className="flex-1  justify-center items-center text-center hidden md:block">
                        Need Help? Talk to us at
                        <span
                            className="cursor-pointer px-1 underline whitespace-nowrap"
                            onClick={() => (window.location.href = "tel:+918968839609")}
                        >
                            +91 8968839609
                        </span>
                        Or
                        <span
                            className="cursor-pointer px-1 underline whitespace-nowrap"
                            onClick={handleButtonClick}
                        >
                            Request a Callback?
                        </span>
                    </div>
                </div>
                <div className='h-6 w-[100%]  md:hidden   bg-[#02347D] text-white font-bold md:text-base text-[10px] whitespace-nowrap flex justify-center items-center top-12 fixed z-20 '>Need Help? Talk to us at <span className='cursor-pointer px-1 underline whitespace-nowrap' onClick={() => window.location.href = 'tel:+918968839609'}>+91 8968839609 </span>  Or <span className='cursor-pointer px-1 underline whitespace-nowrap' onClick={handleButtonClick}>Request a Callback?</span> </div>

                <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize="Request Callback"
                    onClickName="Education Loan Page - Request Callback"
                    leadBySource={
                        typeof window !== "undefined"
                            ? window.location.href
                            : "fallback-url"
                    }
                />
                <div className="pt-8">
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
    );
}
