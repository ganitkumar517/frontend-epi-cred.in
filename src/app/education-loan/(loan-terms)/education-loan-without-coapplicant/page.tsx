import React from 'react'
import WithoutCoapplicant from '@/components/loan-terms/without-coapplicant/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Education Loan Without Co-Applicant: Complete Guide 2025",
    description:
        "Study Abroad Loans Without Co-Applicant. Don’t have a co-applicant? Check out education loan options that don’t require guarantors or collateral.",
    openGraph: {
        title: "Education Loan Without Co-Applicant: Complete Guide 2025",
        description:
            "Study Abroad Loans Without Co-Applicant. Don’t have a co-applicant? Check out education loan options that don’t require guarantors or collateral.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loan-without-co-applicant.svg",
                alt: "Education Loan Without Co-Applicant: Complete Guide 2025",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loan-without-coapplicant",
    },
};

const page = () => {
    return (
        <div>
            <WithoutCoapplicant />
        </div>
    )
}

export default page
