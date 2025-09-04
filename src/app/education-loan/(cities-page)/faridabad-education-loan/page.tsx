import React from 'react'
import Faridabad from '@/components/cities-page/faridabad/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Study Loan in Faridabad: Compare and Apply Easily",
    description:
        "Confused about education loans in Faridabad? Read which banks and NBFCs offer the best deals for your studies with full expense coverage",
    openGraph: {
        title: "Study Loan in Faridabad: Compare and Apply Easily",
        description:
            "Confused about education loans in Faridabad? Read which banks and NBFCs offer the best deals for your studies with full expense coverage",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Study Loan in Faridabad: Compare and Apply Easily",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/faridabad-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Faridabad />
        </div>
    )
}








