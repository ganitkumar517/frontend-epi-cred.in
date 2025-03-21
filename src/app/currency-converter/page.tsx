import React from 'react'
import CurrencyConverter from '@/components/currency-converter/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Currency Converter – Convert Exchange Rates Instantly',
    description:
        'Convert currencies instantly with our easy-to-use currency converter. Get real-time exchange rates for Indian and international currencies.',
    openGraph: {
        title: 'Currency Converter – Convert Exchange Rates Instantly',
        description:
            'Convert currencies instantly with our easy-to-use currency converter. Get real-time exchange rates for Indian and international currencies.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584570/og-images/xt80egr2h335wt7kexfe.png',
                alt: 'Currency Converter',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/currency-converter',
    },
}

export default function Page() {
    return (
        <div>
            <CurrencyConverter />
        </div>
    )
}
