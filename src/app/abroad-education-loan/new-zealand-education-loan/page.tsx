import React from 'react'
import NewZealand from '@/components/destination-page/new-zealand/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "New Zealand Education Loan for Indian Students: Everything You Should Know  ",
    description:
        "New Zealand Education Loan. Learn everything about education loans for Indian students. ",
    openGraph: {
        title: "New Zealand Education Loan for Indian Students: Everything You Should Know ",
        description:
            "New Zealand Education Loan. Learn everything about education loans for Indian students. ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "newzealand Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/new-zealand-education-loan",
    },
};

export default function page() {
    return <NewZealand />
}