import React from 'react'
import EstimateFutureEarnings from '../../components/estimate-future-earnings/page'

const page = () => {
  return (
    <div>
      <head>
                <title>Salary Hike Calculator – Estimate Your Earnings After Graduation</title>
                <meta
                    name="description"
                    content="Calculate your potential salary increase after completing your studies. Compare pre- and post-education earnings to make informed career and financial decisions with EpiCred."
                />
                <meta
                    property="og:title"
                    content="Salary Hike Calculator – Estimate Your Earnings After Graduation"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Calculate your potential salary increase after completing your studies. Compare pre- and post-education earnings to make informed career and financial decisions with EpiCred."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/estimate-future-earnings" />
            </head>
      <EstimateFutureEarnings/>
    </div>
  )
}

export default page
