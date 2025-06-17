import React from 'react'
import EmiCalculator from '@/components/emi-calculator/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Education Loan EMI Calculator – Plan Your Repayments Easily',
    description:
        'Calculate your monthly EMI for an education loan. Estimate repayment amounts based on loan amount, interest rate, and tenure with EpiCred’s EMI calculator.',
    openGraph: {
        title: 'Education Loan EMI Calculator – Plan Your Repayments Easily',
        description:
            'Calculate your monthly EMI for an education loan. Estimate repayment amounts based on loan amount, interest rate, and tenure with EpiCred’s EMI calculator.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584364/og-images/inuhiutbip8lmu21eujv.png',
                alt: 'Education Loan EMI Calculator ',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/education-loan-emi-calculator',
    },
}

const page = () => {

    const breadcrumbSchema = {
        "@context": "https://schema.org/",

        "@type": "BreadcrumbList",

        "itemListElement": [{

            "@type": "ListItem",

            "position": 1,

            "name": "EpiCred",

            "item": "https://epicred.in/"

        }, {

            "@type": "ListItem",

            "position": 2,

            "name": "Education Loan",

            "item": "https://epicred.in/education-loan"

        }, {

            "@type": "ListItem",

            "position": 3,

            "name": "Education Loan EMI Calculator"

        }]
    }
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <EmiCalculator />
        </div>
    )
}

export default page
