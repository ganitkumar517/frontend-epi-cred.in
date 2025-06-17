import React from 'react'
import Icici from '@/components/bank-page/icici/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ICICI Bank Study Loan - Finance Your Global Education",
    description:
        "Discover ICICI Bank's study loans for aspiring international students. Find out about loan amounts, interest rates, and the application procedure. ",
    openGraph: {
        title: "ICICI Bank Study Loan - Finance Your Global Education",
        description:
            "Discover ICICI Bank's study loans for aspiring international students. Find out about loan amounts, interest rates, and the application procedure.",
        type: "website",
        images: [
            {
                url: "/bank-logo/icici.png",
                alt: "ICICI Bank Study Loan - Finance Your Global Education",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/icici-bank-study-abroad-loan",
    },
};

export default function page() {
    return <Icici />
}