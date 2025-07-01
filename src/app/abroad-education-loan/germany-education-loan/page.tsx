import React from 'react'
import Germany from '@/components/destination-page/germany/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan for Germany: Everything You Should Know  ",
    description:
        "Education loan for Germany made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students ",
    openGraph: {
        title: "Education Loan for Germany: Everything You Should Know ",
        description:
            "Education loan for Germany made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students  ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Germany Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/germany-education-loan",
    },
};

export default function page() {
    return <Germany />
}