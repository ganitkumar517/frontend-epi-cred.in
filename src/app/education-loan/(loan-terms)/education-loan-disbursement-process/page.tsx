import React from 'react'
import Disbursement from '@/components/loan-terms/disbursement-process/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "How The Education Loan Disbursement Process Works",
    description:
        "Get a complete guide on the education loan disbursement process. Understand steps, timelines, types of disbursement and tips for an easy approval of loan.",
    openGraph: {
        title: "How The Education Loan Disbursement Process Works",
        description:
            "Get a complete guide on the education loan disbursement process. Understand steps, timelines, types of disbursement and tips for an easy approval of loan.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loan-disbursement-process.svg",
                alt: "How The Education Loan Disbursement Process Works",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loan-disbursement-process",
    },
};

const page = () => {
    return (
        <div>
            <Disbursement />
        </div>
    )
}

export default page
