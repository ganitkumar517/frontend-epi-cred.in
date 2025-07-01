import React from 'react'
import Us from '@/components/destination-page/us-page/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "US Education Loan: Everything You Should Know ",
    description:
        "Find the best education loans to study in the USA. Learn about eligibility, interest rates, and how to apply easily.",
    openGraph: {
        title: "US Education Loan: Everything You Should Know",
        description:
            "Find the best education loans to study in the USA. Learn about eligibility, interest rates, and how to apply easily.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "US Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/us-student-loan",
    },
};

export default function page() {
    return <Us />
}
