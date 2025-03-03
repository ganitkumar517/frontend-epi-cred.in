import HealthInsurance from '@/components/services/health-insurance/page'
import React from 'react'

export default function page() {
  return (
    <div>
      <head>
        <title>Get Student Health Insurance Abroad</title>
        <meta
          name="description"
          content="Secure your health while studying abroad with the best international student health insurance plans. Compare and apply today."
        />
        <meta
          property="og:title"
          content="Get Student Health Insurance Abroad"
        />
        <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/o3prfk1av8codagwzuej" />
        <meta
          property="og:description"
          content="Secure your health while studying abroad with the best international student health insurance plans. Compare and apply today."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://epicred.in/services/health-insurance" />
      </head>
      <HealthInsurance />
    </div>
  )
}
