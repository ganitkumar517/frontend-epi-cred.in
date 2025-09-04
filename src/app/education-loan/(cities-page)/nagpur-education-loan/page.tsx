import React from 'react'
import Nagpur from '@/components/cities-page/nagpur/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan in Nagpur: Options for Students in 2025",
    description:
        "Looking for the best education loan in Nagpur? Get full details on interest rates, documents, top lenders, and how to apply without any confusion",
    openGraph: {
        title: "Education Loan in Nagpur: Options for Students in 2025",
        description:
            "Looking for the best education loan in Nagpur? Get full details on interest rates, documents, top lenders, and how to apply without any confusion",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan in Nagpur: Options for Students in 2025",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/nagpur-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Nagpur />
        </div>
    )
}














