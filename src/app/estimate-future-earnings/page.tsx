import React from 'react'
import EstimateFutureEarnings from '@/components/estimate-future-earnings/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Salary Hike Calculator – Estimate Your Earnings After Graduation',
    description:
        'Calculate your potential salary increase after completing your studies. Compare pre- and post-education earnings to make informed career and financial decisions with EpiCred.',
    openGraph: {
        title: 'Salary Hike Calculator – Estimate Your Earnings After Graduation',
        description:
            'Calculate your potential salary increase after completing your studies. Compare pre- and post-education earnings to make informed career and financial decisions with EpiCred.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584575/og-images/uu7vgt8cabs3dx6r0d3f.png',
                alt: 'Salary Hike Calculator',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/estimate-future-earnings',
    },
}

export default function Page() {
    return <EstimateFutureEarnings />
}
