import React from 'react'
import Auxilo from '@/components/bank-page/auxilo/page'
import type { Metadata } from "next";


export const metadata: Metadata = {
    title: "Auxilo Education Loan - Flexible Funding Solutions",
    description:
        "Explore Auxilo's education loan offerings with flexible repayment options. Learn about eligibility criteria, loan features, and steps to apply for financial assistance.",
    openGraph: {
        title: "Auxilo Education Loan - Flexible Funding Solutions",
        description:
            "Explore Auxilo's education loan offerings with flexible repayment options. Learn about eligibility criteria, loan features, and steps to apply for financial assistance",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/yoi8mxxirehskpdt32y7.svg",
                alt: "Auxilo Education Loan - Flexible Funding Solutions",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/auxilo-education-loan",
    },
};

export default function page() {
    return <Auxilo />
}
