
import Page from '@/components/check-loan-eligibility/page'
import React from 'react'

const page = () => {
  return (
    <div>
       <head>
                <title>Education Loan Eligibility Checker – Find Your Best Loan Option</title>
                <meta
                    name="description"
                    content="Check your education loan eligibility instantly with EpiCred. Find out which banks and lenders offer the best study loan options for your needs in India and abroad."
                />
                <meta
                    property="og:title"
                    content="Education Loan Eligibility Checker – Find Your Best Loan Option"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/cxa99ldjfvvvnulwaahr.svg"/>
                <meta
                    property="og:description"
                    content="Check your education loan eligibility instantly with EpiCred. Find out which banks and lenders offer the best study loan options for your needs in India and abroad."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/education-loan-eligibility-checker" />
            </head>
      <Page />
    </div>
  )
}

export default page
