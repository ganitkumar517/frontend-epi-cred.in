import React from 'react'
import Documents from '@/components/loan-terms/documents-required/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "What Documents Are Required for an Education Loan",
    description:
        "Planning to apply for an education loan? Here’s a list of documents required for an education loan from academic records and ID proof to fees and income details.",
    openGraph: {
        title: "What Documents Are Required for an Education Loan",
        description:
            "Planning to apply for an education loan? Here’s a list of documents required for an education loan from academic records and ID proof to fees and income details.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "What Documents Are Required for an Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/documents-required-for-an-education-loan",
    },
};

export default function page() {
    return <Documents />
}


