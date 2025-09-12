import React from 'react'
import Delhi from '@/components/cities-page/delhi/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan in Delhi for Indian and Abroad Studies",
    description:
        "Get the best education loan in Delhi for study in India or abroad. Compare lenders, check eligibility, and apply easily with expert help from EpiCred",
    openGraph: {
        title: "Education Loan in Delhi for Indian and Abroad Studies",
        description:
            "Get the best education loan in Delhi for study in India or abroad. Compare lenders, check eligibility, and apply easily with expert help from EpiCred",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan in Delhi for Indian and Abroad Studies",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/delhi-education-loan",
    },
};

const locationSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "EpiCred",
    "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757666353/delhi-desc_ekcqbv.png",
    "@id": "",
    "url": "https://epicred.in/education-loan/delhi-education-loan",
    "telephone": "+91 8968839609",
    "priceRange": "$",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "55, Lane-2, Westend Marg",
        "addressLocality": "Saket, New Delhi, Delhi",
        "postalCode": "110030",
        "addressCountry": "IN"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 28.5186773,
        "longitude": 77.198829
    },
    "sameAs": [
        "https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL",
        "https://x.com/EpiCredofficial",
        "https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA==",
        "https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil",
        "https://www.linkedin.com/company/epicred/"
    ]
};

export default function page() {
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(locationSchema)
                }}
            />
            <Delhi />
        </div>
    )
}







