import React from 'react'
import Surat from '@/components/cities-page/surat/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Study Loan in Surat: Compare Banks, NBFCs and Apply Easily",
    description:
        "Looking for an education loan in Surat? Find out which banks and NBFCs offer the best options for studying in India or abroad with full expense coverage",
    openGraph: {
        title: "Study Loan in Surat: Compare Banks, NBFCs and Apply Easily",
        description:
            "Looking for an education loan in Surat? Find out which banks and NBFCs offer the best options for studying in India or abroad with full expense coverage",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Study Loan in Surat: Compare Banks, NBFCs and Apply Easily",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/surat-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Surat />
        </div>
    )
}

















