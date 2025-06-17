import React from 'react'
import Idfc from '@/components/bank-page/idfc/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "IDFC First Bank Education Loan: Everything you Need to Know  ",
    description:
        "Explore IDFC FIRST Bank student loans—low interest rates, quick approval, and funding for tuition, travel, and more. ",
    openGraph: {
        title: "IDFC First Bank Education Loan: Everything you Need to Know  ",
        description:
            "Explore IDFC FIRST Bank student loans—low interest rates, quick approval, and funding for tuition, travel, and more.  ",
        type: "website",
        images: [
            {
                url: "/bank-logo/idfc.svg",
                alt: "IDFC First Bank Education Loan: Everything you Need to Know",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/idfc-bank-education-loan",
    },
};

export default function page() {
    return <Idfc />
}

