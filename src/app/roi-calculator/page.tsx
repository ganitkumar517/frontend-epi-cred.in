import React from 'react'
import RoiCalculator from '../../components/roi-calculator/page'

const page = () => {
  return (
    <div>
      <head>
                <title>ROI Calculator – Evaluate Your Education Investment Returns</title>
                <meta
                    name="description"
                    content="Calculate the return on investment (ROI) for your education. Compare study costs with potential earnings to make informed financial decisions with EpiCred."
                />
                <meta
                    property="og:title"
                    content="ROI Calculator – Evaluate Your Education Investment Returns"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/k23wbi6x6x9wnlobaj1y.svg"/>
                <meta
                    property="og:description"
                    content="Calculate the return on investment (ROI) for your education. Compare study costs with potential earnings to make informed financial decisions with EpiCred."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/roi-calculator" />
            </head>
      <RoiCalculator/>
    </div>
  )
}

export default page
