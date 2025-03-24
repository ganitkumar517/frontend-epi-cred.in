import React from 'react'
import TrendingPage from '@/components/trending-page/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Education Loans – Secure the Best Study Loan for India & Abroad',
    description:
        'Find the best education loan options with EpiCred. Compare interest rates, repayment plans, and eligibility criteria to finance your studies in India or abroad easily.',
    keywords: [
        'education loan',
        'compare education loans',
        'secure loans',
        'fast approvals',
        'EpiCred',
    ],
    openGraph: {
        title: 'Education Loans – Secure the Best Study Loan for India & Abroad',
        description:
            'Find the best education loan options with EpiCred. Compare interest rates, repayment plans, and eligibility criteria to finance your studies in India or abroad easily.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png',
                alt: 'Education Loans',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/education-loan',
    },
}

export default function Page() {
    return <TrendingPage />
}
