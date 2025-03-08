import React from 'react'
import HealthInsuranceTable from '../../components/health-insurance-compare/page'

const page = () => {
  return (
    <div>
      <head>
                <title>Health Insurance – Secure Your Studies with the Best Plans</title>
                <meta
                    name="description"
                    content="Get the best health insurance plans for students studying in India and abroad. Compare coverage, benefits, and premiums to stay protected with EpiCred."
                />
                <meta
                    property="og:title"
                    content="Health Insurance – Secure Your Studies with the Best Plans"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Get the best health insurance plans for students studying in India and abroad. Compare coverage, benefits, and premiums to stay protected with EpiCred."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/health-insurance-compare" />
            </head>
      <HealthInsuranceTable/>
    </div>
  )
}

export default page
