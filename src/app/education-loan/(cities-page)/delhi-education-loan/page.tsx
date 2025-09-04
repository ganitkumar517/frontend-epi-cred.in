import React from 'react'
import Delhi from '@/components/cities-page/delhi/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan in Delhi for Indian and Abroad Studies",
    description:
        "Get the best education loan in Delhi for study in India or abroad. Compare lenders, check eligibility, and apply easily with expert help from EpiCred",
    openGraph: {
        title: "Education Loan in Delhi for Indian and Abroad Studies",
        description:
            "Get the best education loan in Delhi for study in India or abroad. Compare lenders, check eligibility, and apply easily with expert help from EpiCred",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan in Delhi for Indian and Abroad Studies",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/delhi-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Delhi />
        </div>
    )
}







