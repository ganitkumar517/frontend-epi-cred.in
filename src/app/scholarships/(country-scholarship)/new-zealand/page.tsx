import React from 'react'
import NewZealandScholarships from '@/components/services/scholarship/(country-scholarships)/new-zealand/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Best New Zealand Scholarships for UG and PG Study",
    description:
        "Find the perfect New Zealand scholarship for your undergraduate or postgraduate studies. Fully funded scholarship options are available for Indian students",
    openGraph: {
        title: "Best New Zealand Scholarships for UG and PG Study",
        description:
            "Find the perfect New Zealand scholarship for your undergraduate or postgraduate studies. Fully funded scholarship options are available for Indian students",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "New Zealand Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/new-zealand",
    },
};

export default function page() {
    return <NewZealandScholarships />
}




