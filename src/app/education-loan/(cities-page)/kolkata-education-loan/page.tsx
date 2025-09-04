import React from 'react'
import Kolkata from '@/components/cities-page/kolkata/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan in Kolkata for Studying in India and Abroad",
    description:
        "Confused about getting an education loan in Kolkata? Get to know how to choose the best bank or NBFC, what documents you need, and how to apply smartly",
    openGraph: {
        title: "Education Loan in Kolkata for Studying in India and Abroad",
        description:
            "Confused about getting an education loan in Kolkata? Get to know how to choose the best bank or NBFC, what documents you need, and how to apply smartly",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan in Kolkata for Studying in India and Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/kolkata-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Kolkata />
        </div>
    )
}











