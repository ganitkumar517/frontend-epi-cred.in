import React from 'react'
import Uk from '@/components/destination-page/uk/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "UK Education Loan: Everything You Should Know ",
    description:
        "Find the best education loans to study in the UK. Learn about eligibility, interest rates, and how to apply easily.",
    openGraph: {
        title: "UK Education Loan: Everything You Should Know",
        description:
            "Find the best education loans to study in the UK. Learn about eligibility, interest rates, and how to apply easily.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "UK Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/uk-education-loan",
    },
};

export default function page() {
    return <Uk />
}