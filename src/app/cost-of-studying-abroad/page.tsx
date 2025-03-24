import React from 'react'
import StudyAbroad from '@/components/study-abroad/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Cost of Studying Abroad Calculator – Estimate Your Expenses',
    description:
        'Calculate the total cost of studying abroad, including tuition, living expenses, and other costs. Plan your finances smartly with EpiCred’s study abroad cost calculator.',
    openGraph: {
        title: 'Cost of Studying Abroad Calculator – Estimate Your Expenses',
        description:
            'Calculate the total cost of studying abroad, including tuition, living expenses, and other costs. Plan your finances smartly with EpiCred’s study abroad cost calculator.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584547/og-images/qe2peqgiiqkkhn23yrbd.png',
                alt: 'Cost of Studying Abroad Calculator',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/cost-of-studying-abroad',
    },
}

export default function Page() {
    return (
        <div>
            <StudyAbroad />
        </div>
    )
}
