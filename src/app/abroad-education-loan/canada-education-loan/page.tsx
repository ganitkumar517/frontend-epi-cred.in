import React from 'react'
import Canada from '@/components/destination-page/canada/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Canada Education Loan: Eligibility and Documents Required  ",
    description:
        "Planning to study in Canada? Know about education loan eligibility, documents required, and the easy application process for Indian students.",
    openGraph: {
        title: "Canada Education Loan: Eligibility and Documents Required  ",
        description:
            "Planning to study in Canada? Know about education loan eligibility, documents required, and the easy application process for Indian students. ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Canada Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/canada-education-loan",
    },
};

export default function page() {
    return <Canada />
}