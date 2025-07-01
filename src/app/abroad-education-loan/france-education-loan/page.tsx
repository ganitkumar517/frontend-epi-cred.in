import React from 'react'
import France from '@/components/destination-page/france/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan for France: Everything You Should Know  ",
    description:
        "Education loan for France made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students ",
    openGraph: {
        title: "Education Loan for France: Everything You Should Know ",
        description:
            "Education loan for France made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students  ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "France Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/france-education-loan",
    },
};

export default function page() {
    return <France />
}