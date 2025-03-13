import Refinancing from '@/components/services/refinancing/page'
import React from 'react'

export default function page() {
    return (
        <div>
            <head>
                <title>Education Loan Refinancing - Lower Your EMI</title>
                <meta
                    name="description"
                    content="Refinance your education loan for lower interest rates and reduced EMIs. Save money and manage repayments with ease."
                />
                <meta
                    property="og:title"
                    content="Education Loan Refinancing - Lower Your EMI"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741585806/og-images/b6vxkdd6vwdyletb1xoz.png" />
                <meta
                    property="og:description"
                    content="Refinance your education loan for lower interest rates and reduced EMIs. Save money and manage repayments with ease."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/services/refinancing" />
            </head>
            <Refinancing />
        </div>
    )
}
