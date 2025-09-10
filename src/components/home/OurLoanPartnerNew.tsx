// components/LoanPartners.tsx
"use client";

import Image from "next/image";
import { FC, useState } from "react";
import Heading from "./Heading";
import TaskAltIcon from '@mui/icons-material/TaskAlt';
type LoanPartner = {
    id: number;
    name: string;
    logo: string;
    maxLoan: string;
    coverage: string;
    interestRate: string;
    approvalTime: string;
    buttonColor: string;
    bgColor: string;
};

const loanPartners = [
    {
        id: 1,
        name: "IDFC FIRST Bank",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/hczrrfxcgmcslmuxgwt4.svg",
        maxLoan: "1.5Cr",
        coverage: "100%",
        interestRate: "9.5% - 16%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#B71C1C] hover:bg-[#A31515]", // IDFC red
        bgColor: "bg-[#FFEBEE]", // IDFC light red
        headingTextColor: "text-[#B71C1C]",
        link: '/education-loan/idfc-bank-education-loan'
    },
    {
        id: 2,
        name: "Auxilo",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/yoi8mxxirehskpdt32y7.svg",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "10.25% - 14%",
        approvalTime: "5 days max.",
        buttonColor: "bg-[#F9A825] hover:bg-[#F57F17]", // Auxilo yellow
        bgColor: "bg-[#FFFDE7]", // Auxilo light yellow
        headingTextColor: "text-[#F9A825]",
        link: '/education-loan/auxilo-education-loan'

    },
    {
        id: 3,
        name: "Avanse",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/xm4xnrsa8hwtmbz46q7d.svg",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "10% - 16.5%",
        approvalTime: "5 days max.",
        buttonColor: "bg-[#00ADEF] hover:bg-[#0086BE]", // Avanse blue
        bgColor: "bg-[#E3F2FD]", // Avanse light blue
        headingTextColor: "text-[#00ADEF]",
        link: '/education-loan/avanse-education-loan'

    },
    {
        id: 4,
        name: "ICICI Bank",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/tjismsq2vlzgshhstzbx.svg",
        maxLoan: "3Cr",
        coverage: "100%",
        interestRate: "9.50% - 14.25%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#B84D27] hover:bg-[#A13F1A]", // ICICI orange
        bgColor: "bg-[#FFF3E0]", // ICICI light orange
        headingTextColor: "text-[#B84D27]",
        link: '/education-loan/icici-bank-study-abroad-loan'

    },
    {
        id: 5,
        name: "Bank of Baroda",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489296/bank-logo/majnyirqxrtpush8yz2f.svg",
        maxLoan: "1.50Cr",
        coverage: "95%",
        interestRate: "7.90% - 10.90%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#F36F21] hover:bg-[#D35400]", // BoB orange
        bgColor: "bg-[#FFF3E0]", // BoB light orange
        headingTextColor: "text-[#F36F21]",
        link: '/education-loan/bank-of-baroda-education-loan'

    },
    {
        id: 6,
        name: "Credila",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757146526/credila_rhh9yb.webp",
        maxLoan: "1.50Cr",
        coverage: "100%",
        interestRate: "10.25% - 15%",
        approvalTime: "5 days max.",
        buttonColor: "bg-[#F9A825] hover:bg-[#F57F17]", // Credila yellow
        bgColor: "bg-[#FFFDE7]", // Credila light yellow
        headingTextColor: "text-[#F9A825]",
        link: '/education-loan/hdfc-credila-education-loan'

    },
    {
        id: 7,
        name: "Prodigy Finance",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489294/bank-logo/epqu5pelmvivkuyz495h.svg",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "11.24% - 13.25%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#00B388] hover:bg-[#00896B]", // Prodigy teal
        bgColor: "bg-[#E0F2F1]", // Prodigy light teal
        headingTextColor: "text-[#00B388]",
        link: '/education-loan/prodigy-finance-education-loan'

    },
    {
        id: 8,
        name: "Leap Finance",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757146408/leap_c5ftmb.webp",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "8.45% - 12.25%",
        approvalTime: "5 days max.",
        buttonColor: "bg-[#6C63FF] hover:bg-[#5548C8]", // Leap purple
        bgColor: "bg-[#EDE7F6]", // Leap light purple
        headingTextColor: "text-[#6C63FF]",
        link: '/education-loan/leap-finance-education-loan'

    },
    {
        id: 9,
        name: "InCred Finance",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/xnlln8slwt2cyrhidao3.svg",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "9.5% - 14%",
        approvalTime: "5 days max.",
        buttonColor: "bg-[#E94057] hover:bg-[#C62828]", // InCred pink/red
        bgColor: "bg-[#FCE4EC]", // InCred light pink
        headingTextColor: "text-[#E94057]",
        link: '/education-loan/incred-education-loan'

    },
    {
        id: 10,
        name: "Axis Bank",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1749731348/axis_s2xhra.svg",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "9.35% - 12.75%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#75103F] hover:bg-[#4B0723]", // Axis maroon
        bgColor: "bg-[#F3E5F5]", // Axis light maroon
        headingTextColor: "text-[#75103F]",
        link: '#form'

    },
    {
        id: 11,
        name: "Union Bank of India",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/ls67t1qvkcgygtp03lpt.svg",
        maxLoan: "2Cr",
        coverage: "85%",
        interestRate: "8.70% - 10.35%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#E30613] hover:bg-[#B71C1C]", // Union Bank red
        bgColor: "bg-[#FFEBEE]", // Union Bank light red
        headingTextColor: "text-[#E30613]",
        link: '#form'

    },
    {
        id: 12,
        name: "Punjab National Bank",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151594/pnb_fneia6.webp",
        maxLoan: "100%",
        coverage: "Up to 100%",
        interestRate: "8.70% - 12.35%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#800000] hover:bg-[#5D001E]", // PNB maroon
        bgColor: "bg-[#FFF3E0]", // PNB light maroon
        headingTextColor: "text-[#800000]",
        link: '#form'

    },
    {
        id: 13,
        name: "Propelld",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151661/propelld_eqs5te.webp",
        maxLoan: "100%",
        coverage: "100%",
        interestRate: "12% - 15%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#00B386] hover:bg-[#00896B]", // Propelld teal
        bgColor: "bg-[#E0F2F1]", // Propelld light teal
        headingTextColor: "text-[#00B386]",
        link: '#form'

    },
    {
        id: 14,
        name: "SBI",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151758/sbi_ybxtpt.webp",
        maxLoan: "3Cr",
        coverage: "Up to 95%",
        interestRate: "7.90% - 10.90%",
        approvalTime: "7 days max.",
        buttonColor: "bg-[#1A237E] hover:bg-[#0D1335]", // SBI blue
        bgColor: "bg-[#E3F2FD]", // SBI light blue
        headingTextColor: "text-[#1A237E]",
        link: '#form'

    },
    {
        id: 15,
        name: "Tata Capital",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151740/tata_jegs8b.webp",
        maxLoan: "2Cr",
        coverage: "100%",
        interestRate: "11% - 13.50%",
        approvalTime: "5 days max.",
        buttonColor: "bg-[#0066B3] hover:bg-[#003366]", // Tata blue
        bgColor: "bg-[#E3F2FD]", // Tata light blue
        headingTextColor: "text-[#0066B3]",
        link: '#form'

    },
];

const OurLoanPartnersNew: FC = () => {
    const [showAll, setShowAll] = useState(false);

    // Show only first 4 by default, all if showAll is true
    const displayedPartners = showAll ? loanPartners : loanPartners.slice(0, 4);

    return (
        <section className="w-full text-center py-10">
            <Heading
                startText={"Our Loan"}
                endText={"Partners"}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto py-12 px-4 md:px-12">
                {displayedPartners.map((partner) => (
                    <div
                        key={partner.id}
                        className={`
                            rounded-2xl p-6 shadow-md flex flex-col justify-between text-left
                            ${partner.bgColor}
                        `}
                        style={{ boxShadow: '0 4px 12px 0 rgba(68, 121, 206, 0.16)' }}
                    >
                        {/* Logo + Title */}
                        <div className="flex items-center gap-2 mb-4 justify-center">
                            <Image
                                src={partner.logo}
                                alt={partner.name}
                                width={136}
                                height={48}
                                className="h-8 w-auto object-contain"
                            />
                        </div>

                        {/* Loan Info */}
                        <div className=" grid grid-cols-2 gap-y-5 text-sm">
                            <div className="flex flex-col gap-2 justify-between">
                                <span className={partner.headingTextColor}>💲 Max Loan</span>
                                <span>{partner.maxLoan}</span>
                            </div>
                            <div className="flex flex-col gap-2 justify-between items-end">
                                <span className={`flex items-center gap-1 ${partner.headingTextColor}`}><TaskAltIcon className="w-4 h-4" /> Coverage</span>
                                <span>{partner.coverage}</span>
                            </div>
                            <div className="flex flex-col gap-2 justify-between">
                                <span className={partner.headingTextColor}>% Interest Rate</span>
                                <span>{partner.interestRate}</span>
                            </div>
                            <div className="flex flex-col gap-2 justify-between items-end">
                                <span className={partner.headingTextColor}>⏱ Approval Time</span>
                                <span>{partner.approvalTime}</span>
                            </div>
                        </div>

                        {/* Button */}
                        <a href={partner.link}>
                            <button
                                className={`
                                mt-8 w-full text-white py-2 rounded-lg font-medium transition
                        ${partner.buttonColor}
                            `}
                            >
                                Apply Now
                            </button>
                        </a>
                    </div>
                ))}
            </div>

            {/* View All */}
            {
                !showAll && loanPartners.length > 4 && (
                    <div className="mt-6">
                        <button
                            onClick={() => setShowAll(true)}
                            className="text-blue-600 underline text-sm font-medium"
                        >
                            View All
                        </button>
                    </div>
                )
            }
        </section >
    );
};

export default OurLoanPartnersNew;
