import CurrencyConverter from '@/components/currency-converter/page'
import React from 'react'

export default function page() {
    return (
        <div>
             <head>
                <title>Currency Converter – Convert Exchange Rates Instantly</title>
                <meta
                    name="description"
                    content="Convert currencies instantly with our easy-to-use currency converter. Get real-time exchange rates for Indian and international currencies."
                />
                <meta
                    property="og:title"
                    content="Currency Converter – Convert Exchange Rates Instantly"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584570/og-images/xt80egr2h335wt7kexfe.png"/>
                <meta
                    property="og:description"
                    content="Convert currencies instantly with our easy-to-use currency converter. Get real-time exchange rates for Indian and international currencies."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/currency-converter" />
            </head>
            <CurrencyConverter />
        </div>
    )
}
