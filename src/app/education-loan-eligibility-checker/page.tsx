import Page from '@/components/check-loan-eligibility/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Education Loan Eligibility Checker – Find Your Best Loan Option',
    description:
        'Check your education loan eligibility instantly with EpiCred. Find out which banks and lenders offer the best study loan options for your needs in India and abroad.',
    openGraph: {
        title: 'Education Loan Eligibility Checker – Find Your Best Loan Option',
        description:
            'Check your education loan eligibility instantly with EpiCred. Find out which banks and lenders offer the best study loan options for your needs in India and abroad.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584486/og-images/huhnwjwkfpanhmchbjad.png',
                alt: 'Education Loan Eligibility Checker',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/education-loan-eligibility-checker',
    },
}

export default function EligibilityCheckerPage() {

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
            "name": "Education Loan Eligibility Checker"
        }]
    }
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <Page />
        </>
    )
}
