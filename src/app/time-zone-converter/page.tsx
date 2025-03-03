import TimeZone from '@/components/time-zone-converter/page'
import React from 'react'

export default function page() {
    return (
        <div>
            <head>
                <title>Time Zone Converter - Check Global Time Differences</title>
                <meta
                    name="description"
                    content="Easily convert time zones and schedule meetings across different countries. Get accurate time conversions instantly."
                />
                <meta
                    property="og:title"
                    content="Time Zone Converter - Check Global Time Differences"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/j5m03ugjxty6drobnonb.svg"/>
                <meta
                    property="og:description"
                    content="Easily convert time zones and schedule meetings across different countries. Get accurate time conversions instantly."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/time-zone-converter" />
            </head>
            <TimeZone />
        </div>
    )
}
