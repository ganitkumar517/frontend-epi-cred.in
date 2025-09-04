import React from 'react'
import Patna from '@/components/cities-page/patna/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Best Banks and NBFCs for Education Loan in Patna in 2025",
    description:
        "Confused about education loans in Patna? Find out how to choose the right lender, compare loan options, and cover your education expenses stress-free",
    openGraph: {
        title: "Best Banks and NBFCs for Education Loan in Patna in 2025",
        description:
            "Confused about education loans in Patna? Find out how to choose the right lender, compare loan options, and cover your education expenses stress-free",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Best Banks and NBFCs for Education Loan in Patna in 2025",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/patna-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Patna />
        </div>
    )
}















