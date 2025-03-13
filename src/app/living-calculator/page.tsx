import CostOfLiving from '@/components/cost-of-living/page'
import React from 'react'

export default function page() {
    return (
        <div>
            <head>
                <title>Living Cost Calculator - Plan Your Study Abroad Budget</title>
                <meta
                    name="description"
                    content="Estimate your monthly expenses while studying abroad. Plan your finances effectively with our living cost calculator."
                />
                <meta
                    property="og:title"
                    content="Living Cost Calculator - Plan Your Study Abroad Budget"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584536/og-images/pect1fyvpwnsawcwnkc6.png"/>
                <meta
                    property="og:description"
                    content="Estimate your monthly expenses while studying abroad. Plan your finances effectively with our living cost calculator."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/living-calculator" />
            </head>
            <CostOfLiving />
        </div>
    )
}
