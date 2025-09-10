'use client'
import React, { useState } from 'react'
import Heading from './Heading'
import Image from 'next/image'

const services = [
    {
        title: "Abroad Education Loan",
        description: "Get the best rates and fast approvals abroad.",
        href: "/services/abroad-education-loan"
    },
    {
        title: "Domestic Education Loan",
        description: "Collateral or not, we find the perfect domestic education loan for you.",
        href: "/services/domestic-education-loan"
    },
    {
        title: "Education Loan Refinancing",
        description: "Smart refinancing solutions to reduce repayment burden and simplify your future.",
        href: "/services/refinancing"
    },
    {
        title: "US Health Insurance",
        description: "Stay protected with accepted, affordable US student health insurance plans.",
        href: "/services/health-insurance"
    },
    {
        title: "Travel Insurance",
        description: "Protect yourself from any kind of emergency when you are travelling abroad for your studies.",
        href: "/services/travel-insurance"
    },
    {
        title: "Forex Card",
        description: "Get a forex card with the best exchange rates, zero markup, and security.",
        href: "/services/forex-card"
    },
    {
        title: "SIM Card",
        description: "Distance feels smaller when you can call home anytime. We will get you a SIM that makes it easy.",
        href: "/services/sim-card"
    },
    {
        title: "Credit Card",
        description: "Get your reliable student credit card to spend and build credit abroad.",
        href: "/services/credit-card"
    },
    {
        title: "GIC",
        description: "Complete your GIC with ease and focus on preparing for Canada.",
        href: "/services/gic"
    },
    {
        title: "Block Account",
        description: "Easily open your block account with us and secure your Germany study visa.",
        href: "/services/block-account"
    },
    {
        title: "Bank Account",
        description: "From paperwork to approval, we make opening your bank account abroad easy.",
        href: "/services/bank-account"
    }
];

export default function OurServicesNew() {
    const [showAll, setShowAll] = useState(false);

    // Show first 5, then "View All" button, then rest if showAll
    const visibleServices = showAll ? services : services.slice(0, 5);

    return (
        <div className="flex justify-center items-center flex-col py-12  lg:px-28 px-4 md:px-12">
            <Heading startText='Our Top' endText='Services' />
            <div className="flex flex-col lg:flex-row gap-8 w-full max-w-5xl mt-8">
                <div className="flex-1">
                    <div className="grid grid-cols-2 md:gap-6 gap-2">
                        {visibleServices.map((service, idx) => (
                            <div key={service.title} className="flex flex-col gap-2 bg-white rounded-xl  p-5">
                                <p className="lg:text-xl md:text-base text-sm text-[#305692] font-semibold">{service.title}</p>
                                <p className="md:text-sm text-xs text-[#3A3A3A]">{service.description}</p>
                                <a href={service.href} className="text-[#3E6EBB] md:text-sm text-xs flex items-center gap-2 font-medium group w-fit">
                                    Apply Now
                                    <span className='border border-[#DA00FF] rounded-full p-1.5 w-7 h-7 flex items-center justify-center group-hover:bg-[#F7E6FF] transition'>
                                        <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1757323975/export-icon_xenyqx.webp" alt='export-icon' width={18} height={18} />
                                    </span>
                                </a>
                            </div>
                        ))}
                        {!showAll && (
                            <div className='flex justify-center items-center'>
                                <button
                                    className='text-[#4479CE] hover:text-blue-800 text-center underline text-xs md:text-sm'
                                    onClick={() => setShowAll(true)}
                                >
                                    View All Services
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <div className="flex-1 flex justify-center items-center">
                    <Image
                        src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1757323075/left_img_2_mckzb1.webp"
                        alt='our-services-banner'
                        width={320}
                        height={400}
                        className="rounded-2xl object-cover"
                    />
                </div>
            </div>
        </div>
    )
}
