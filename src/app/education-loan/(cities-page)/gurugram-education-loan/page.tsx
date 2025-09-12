import React from 'react'
import Gurugram from '@/components/cities-page/gurugram/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top Banks and NBFCs for Education Loan in Gurugram",
    description:
        "Education loan in Gurugram for Indian and international studies. Know which lenders offer full cost coverage, low interest, and easy repayment terms",
    openGraph: {
        title: "Top Banks and NBFCs for Education Loan in Gurugram",
        description:
            "Education loan in Gurugram for Indian and international studies. Know which lenders offer full cost coverage, low interest, and easy repayment terms",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Top Banks and NBFCs for Education Loan in Gurugram",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/gurugram-education-loan",
    },
};

const gurugramSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "EpiCred",
    "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757664900/gurugram_wvvvu5.png",
    "@id": "",
    "url": "https://epicred.in/education-loan/gurugram-education-loan",
    "telephone": "+91 8968839609",
    "priceRange": "$",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "F12/8A, Golf Course Rd, DLF Phase 1, Sector 27",
        "addressLocality": " Gurugram, Haryana",
        "postalCode": "122009",
        "addressCountry": "IN"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 28.465924,
        "longitude": 77.0917199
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
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(gurugramSchema)
                }}
            />
            <div>
                <Gurugram />
            </div>
        </>
    )
}
