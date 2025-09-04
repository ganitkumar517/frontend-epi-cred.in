import React from 'react'
import Gurugram from '@/components/cities-page/gurugram/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top Banks and NBFCs for Education Loan in Gurugram",
    description:
        "Education loan in Gurugram for Indian and international studies. Know which lenders offer full cost coverage, low interest, and easy repayment terms",
    openGraph: {
        title: "Top Banks and NBFCs for Education Loan in Gurugram",
        description:
            "Education loan in Gurugram for Indian and international studies. Know which lenders offer full cost coverage, low interest, and easy repayment terms",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Top Banks and NBFCs for Education Loan in Gurugram",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/gurugram-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Gurugram />
        </div>
    )
}









