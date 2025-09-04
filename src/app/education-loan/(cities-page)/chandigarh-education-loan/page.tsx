import React from 'react'
import Chandigarh from '@/components/cities-page/chandigarh/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan Options in Chandigarh for India and Abroad",
    description:
        "Get complete details on education loans in Chandigarh. Be it a public bank, a private one, or an NBFC, see your options and choose the loan that fits you best",
    openGraph: {
        title: "Education Loan Options in Chandigarh for India and Abroad",
        description:
            "Get complete details on education loans in Chandigarh. Be it a public bank, a private one, or an NBFC, see your options and choose the loan that fits you best",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan Options in Chandigarh for India and Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/chandigarh-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Chandigarh />
        </div>
    )
}





