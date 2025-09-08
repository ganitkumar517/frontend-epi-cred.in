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

const loanPartners: LoanPartner[] = [
    {
        id: 1,
        name: "IDFC FIRST Bank",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/hczrrfxcgmcslmuxgwt4.svg",
        maxLoan: "₹1.5 Cr",
        coverage: "100%",
        interestRate: "9.5 - 16%",
        approvalTime: "7 days max.",
        buttonColor: "bg-red-600 hover:bg-red-700",
        bgColor: "bg-red-50",
    },
    {
        id: 2,
        name: "Auxilo",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/yoi8mxxirehskpdt32y7.svg",
        maxLoan: "₹1.2 Cr",
        coverage: "90%",
        interestRate: "10.0 - 15%",
        approvalTime: "5 days max.",
        buttonColor: "bg-yellow-600 hover:bg-yellow-700",
        bgColor: "bg-yellow-50",
    },
    {
        id: 3,
        name: "Avanse Financial Services",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/xm4xnrsa8hwtmbz46q7d.svg",
        maxLoan: "₹1.5 Cr",
        coverage: "100%",
        interestRate: "9.5 - 15%",
        approvalTime: "7 days max.",
        buttonColor: "bg-teal-700 hover:bg-teal-800",
        bgColor: "bg-teal-50",
    },
    {
        id: 4,
        name: "ICICI Bank",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/tjismsq2vlzgshhstzbx.svg",
        maxLoan: "₹1.5 Cr",
        coverage: "100%",
        interestRate: "9.5 - 15%",
        approvalTime: "7 days max.",
        buttonColor: "bg-red-700 hover:bg-red-800",
        bgColor: "bg-red-50",
    },
    {
        id: 5,
        name: "Bank of Baroda",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489296/bank-logo/majnyirqxrtpush8yz2f.svg",
        maxLoan: "₹1.3 Cr",
        coverage: "95%",
        interestRate: "9.0 - 14%",
        approvalTime: "8 days max.",
        buttonColor: "bg-blue-800 hover:bg-blue-900",
        bgColor: "bg-blue-50",
    },
    {
        id: 6,
        name: "Credila",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757146526/credila_rhh9yb.webp",
        maxLoan: "₹1.4 Cr",
        coverage: "98%",
        interestRate: "10.5 - 16%",
        approvalTime: "6 days max.",
        buttonColor: "bg-orange-600 hover:bg-orange-700",
        bgColor: "bg-orange-50",
    },
    {
        id: 7,
        name: "Prodigy",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489294/bank-logo/epqu5pelmvivkuyz495h.svg",
        maxLoan: "₹1.2 Cr",
        coverage: "90%",
        interestRate: "11.0 - 17%",
        approvalTime: "10 days max.",
        buttonColor: "bg-green-700 hover:bg-green-800",
        bgColor: "bg-green-50",
    },
    {
        id: 8,
        name: "Leap finance",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757146408/leap_c5ftmb.webp",
        maxLoan: "₹1.1 Cr",
        coverage: "85%",
        interestRate: "12.0 - 18%",
        approvalTime: "9 days max.",
        buttonColor: "bg-purple-700 hover:bg-purple-800",
        bgColor: "bg-purple-50",
    },
    {
        id: 9,
        name: "Incred",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/xnlln8slwt2cyrhidao3.svg",
        maxLoan: "₹1.0 Cr",
        coverage: "80%",
        interestRate: "11.5 - 17%",
        approvalTime: "8 days max.",
        buttonColor: "bg-pink-700 hover:bg-pink-800",
        bgColor: "bg-pink-50",
    },
    {
        id: 10,
        name: "Axis",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1749731348/axis_s2xhra.svg",
        maxLoan: "₹1.3 Cr",
        coverage: "92%",
        interestRate: "10.0 - 15%",
        approvalTime: "7 days max.",
        buttonColor: "bg-gray-700 hover:bg-gray-800",
        bgColor: "bg-gray-50",
    },
    // Added from @file_context_0
    {
        id: 11,
        name: "Union",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/ls67t1qvkcgygtp03lpt.svg",
        maxLoan: "₹1.0 Cr",
        coverage: "80%",
        interestRate: "10.0 - 15%",
        approvalTime: "8 days max.",
        buttonColor: "bg-blue-700 hover:bg-blue-800",
        bgColor: "bg-blue-50",
    },
    {
        id: 12,
        name: "Punjab",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151594/pnb_fneia6.webp",
        maxLoan: "₹1.0 Cr",
        coverage: "80%",
        interestRate: "10.0 - 15%",
        approvalTime: "8 days max.",
        buttonColor: "bg-yellow-700 hover:bg-yellow-800",
        bgColor: "bg-yellow-50",
    },
    {
        id: 13,
        name: "Propelld",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151661/propelld_eqs5te.webp",
        maxLoan: "₹1.0 Cr",
        coverage: "80%",
        interestRate: "10.0 - 15%",
        approvalTime: "8 days max.",
        buttonColor: "bg-green-700 hover:bg-green-800",
        bgColor: "bg-green-50",
    },
    {
        id: 14,
        name: "Sbi",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151758/sbi_ybxtpt.webp",
        maxLoan: "₹1.0 Cr",
        coverage: "80%",
        interestRate: "10.0 - 15%",
        approvalTime: "8 days max.",
        buttonColor: "bg-blue-900 hover:bg-blue-950",
        bgColor: "bg-blue-100",
    },
    {
        id: 15,
        name: "Tata",
        logo: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757151740/tata_jegs8b.webp",
        maxLoan: "₹1.0 Cr",
        coverage: "80%",
        interestRate: "10.0 - 15%",
        approvalTime: "8 days max.",
        buttonColor: "bg-gray-800 hover:bg-gray-900",
        bgColor: "bg-gray-100",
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto py-12 px-4 md:px-12">
                {displayedPartners.map((partner) => (
                    <div
                        key={partner.id}
                        className={`
                            rounded-2xl p-6 shadow-md flex flex-col justify-between text-left
                            ${partner.bgColor}
                        `}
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
                                <span>💲 Max Loan</span>
                                <span>{partner.maxLoan}</span>
                            </div>
                            <div className="flex flex-col gap-2 justify-between items-end">
                                <span className="flex items-center gap-1"><TaskAltIcon className="w-4 h-4" /> Coverage</span>
                                <span>{partner.coverage}</span>
                            </div>
                            <div className="flex flex-col gap-2 justify-between">
                                <span>% Interest Rate</span>
                                <span>{partner.interestRate}</span>
                            </div>
                            <div className="flex flex-col gap-2 justify-between items-end">
                                <span>⏱ Approval Time</span>
                                <span>{partner.approvalTime}</span>
                            </div>
                        </div>

                        {/* Button */}
                        <button
                            className={`
                                mt-8 w-full text-white py-2 rounded-lg font-medium transition
                        ${partner.buttonColor}
                            `}
                        >
                            Apply Now
                        </button>
                    </div>
                ))}
            </div>

            {/* View All */}
            {!showAll && loanPartners.length > 4 && (
                <div className="mt-6">
                    <button
                        onClick={() => setShowAll(true)}
                        className="text-blue-600 underline text-sm font-medium"
                    >
                        View All
                    </button>
                </div>
            )}
        </section>
    );
};

export default OurLoanPartnersNew;
