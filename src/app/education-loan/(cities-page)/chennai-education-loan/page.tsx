import React from 'react'
import Chennai from '@/components/cities-page/chennai/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top Education Loan Options for Students in Chennai",
    description:
        "Need an education loan in Chennai to study in India or abroad? Read about top lenders, eligibility criteria, interest rates, and tips for a faster approval",
    openGraph: {
        title: "Top Education Loan Options for Students in Chennai",
        description:
            "Need an education loan in Chennai to study in India or abroad? Read about top lenders, eligibility criteria, interest rates, and tips for a faster approval",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Top Education Loan Options for Students in Chennai",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/chennai-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Chennai />
        </div>
    )
}






