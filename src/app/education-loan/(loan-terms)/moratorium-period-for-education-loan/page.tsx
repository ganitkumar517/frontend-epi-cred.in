import React from 'react'
import Moratorium from '@/components/loan-terms/moratarium-periods/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Moratorium Period for Education Loans: Complete Guide",
    description:
        "A moratorium period in education loans offers a payment holiday period during studies, allowing students to focus on learning before starting repayments.",
    openGraph: {
        title: "Moratorium Period for Education Loans: Complete Guide",
        description:
            "A moratorium period in education loans offers a payment holiday period during studies, allowing students to focus on learning before starting repayments.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/moratorium-period-for-education-loans.svg",
                alt: "Moratorium Period for Education Loans: Complete Guide",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/moratorium-period-for-education-loan",
    },
};

const page = () => {
    return (
        <div>
            <Moratorium />
        </div>
    )
}

export default page
