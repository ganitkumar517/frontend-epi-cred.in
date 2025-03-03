import WeatherZone from '@/components/weather-abroad/page'
import React from 'react'

export default function page() {
    return (
        <div>
            <head>
                <title>Check Weather Abroad  - Plan Your Travel Smartly</title>
                <meta
                    name="description"
                    content="Get real-time weather updates for your study destination. Plan your travel and packing accordingly with accurate forecasts."
                />
                <meta
                    property="og:title"
                    content="Check Weather Abroad  - Plan Your Travel Smartly"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/cu1tspdmyjw6sxyz7qpn.svg"/>
                <meta
                    property="og:description"
                    content="Get real-time weather updates for your study destination. Plan your travel and packing accordingly with accurate forecasts."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/weather-abroad" />
            </head>
            <WeatherZone />
        </div>
    )
}
