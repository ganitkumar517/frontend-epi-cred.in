import React from 'react'
import Baroda from '@/components/bank-page/baroda/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Bank of Baroda Student Loan: All You Need to Know ",
    description:
        "Discover the best education loans in India and learn why Bank of Baroda stands out with competitive interest rates, and student-friendly services ",
    openGraph: {
        title: "Bank of Baroda Student Loan: All You Need to Know",
        description:
            "Discover the best education loans in India and learn why Bank of Baroda stands out with competitive interest rates, and student-friendly services .",
        type: "website",
        images: [
            {
                url: "/bank-logo/bob.svg",
                alt: "Bank of Baroda Student Loan: All You Need to Know",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/bank-of-baroda-education-loan",
    },
};

export default function page() {
    return <Baroda />
}
