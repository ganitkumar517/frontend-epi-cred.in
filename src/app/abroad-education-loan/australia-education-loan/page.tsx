import React from 'react'
import Australia from '@/components/destination-page/australia/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Australia Education Loan: Eligibility and Documents Required  ",
    description:
        "Planning to study in Australia? Know about education loan eligibility, documents required, and the easy application process for Indian students.",
    openGraph: {
        title: "Australia Education Loan: Eligibility and Documents Required  ",
        description:
            "Planning to study in Australia? Know about education loan eligibility, documents required, and the easy application process for Indian students. ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Australia Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/australia-education-loan",
    },
};

export default function page() {
    return <Australia />
}