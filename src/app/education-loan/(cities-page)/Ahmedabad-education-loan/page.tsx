import React from 'react'
import Ahmedabad from '@/components/cities-page/ahmedabad/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan in Ahmedabad: Top Banks and NBFCs to apply",
    description:
        "Confused about education loans in Ahmedabad? Get to know about lenders, eligibility, required documents, and how to apply easily for Indian or overseas courses",
    openGraph: {
        title: "Education Loan in Ahmedabad: Top Banks and NBFCs to apply",
        description:
            "Confused about education loans in Ahmedabad? Get to know about lenders, eligibility, required documents, and how to apply easily for Indian or overseas courses",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan in Ahmedabad: Top Banks and NBFCs to apply",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/ahmedabad-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Ahmedabad />
        </div>
    )
}



