import React from 'react'
import Union from '@/components/bank-page/union/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Everything About Union Bank of India Education Loans  ",
    description:
        "Explore Union Bank of India's education loan schemes for studying in India or abroad. Learn about eligibility, documents, repayment terms, and interest rates .",
    openGraph: {
        title: "Everything About Union Bank of India Education Loans  ",
        description:
            "Explore Union Bank of India's education loan schemes for studying in India or abroad. Learn about eligibility, documents, repayment terms, and interest rates.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/epqu5pelmvivkuyz495h.svg",
                alt: " Everything About Union Bank of India Education Loans",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/union-bank-education-loan",
    },
};

export default function page() {
    return <Union />
}


