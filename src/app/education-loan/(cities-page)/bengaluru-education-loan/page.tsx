import React from 'react'
import Bengaluru from '@/components/cities-page/bengaluru/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "How to Get an Education Loan in Bengaluru Easily?",
    description:
        "Looking for an education loan in Bengaluru? Compare top banks and NBFCs, check interest rates, and get help with documents for India or abroad studies",
    openGraph: {
        title: "How to Get an Education Loan in Bengaluru Easily?",
        description:
            "Looking for an education loan in Bengaluru? Compare top banks and NBFCs, check interest rates, and get help with documents for India or abroad studies",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "How to Get an Education Loan in Bengaluru Easily?",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/bengaluru-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Bengaluru />
        </div>
    )
}




