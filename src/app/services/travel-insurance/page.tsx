import React from 'react'
import TravelInsurance from '@/components/services/travel-insurance/page'

export default function page() {
    return (
        <div>
            <head>
                <title>Get Travel Insurance for Studying Abroad</title>
                <meta
                    name="description"
                    content="Protect your journey with the best student travel insurance. Cover medical emergencies, trip cancellations, and lost baggage."
                />
                <meta
                    property="og:title"
                    content="Get Travel Insurance for Studying Abroad"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585847/og-images/jv1rhzlpxiji4blfkxwq.png" />
                <meta
                    property="og:description"
                    content="Protect your journey with the best student travel insurance. Cover medical emergencies, trip cancellations, and lost baggage."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/services/travel-insurance" />
            </head>
            <TravelInsurance />
        </div>
    )
}
