import StudyAbroad from '@/components/study-abroad/page'
import React from 'react'

export default function page() {
  return (
    <div>
      <head>
                <title>Cost of Studying Abroad Calculator – Estimate Your Expenses</title>
                <meta
                    name="description"
                    content="Calculate the total cost of studying abroad, including tuition, living expenses, and other costs. Plan your finances smartly with EpiCred’s study abroad cost calculator."
                />
                <meta
                    property="og:title"
                    content="Cost of Studying Abroad Calculator – Estimate Your Expenses"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584547/og-images/qe2peqgiiqkkhn23yrbd.png"/>
                <meta
                    property="og:description"
                    content="Calculate the total cost of studying abroad, including tuition, living expenses, and other costs. Plan your finances smartly with EpiCred’s study abroad cost calculator."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/cost-of-studying-abroad" />
            </head>
      <StudyAbroad />
    </div>
  )
}
