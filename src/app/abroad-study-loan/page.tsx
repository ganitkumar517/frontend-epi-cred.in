import React from 'react'
import Page from '@/components/ad-page/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Education Loan Experts | EpiCred – Secure Your Study Abroad Funding',
  description:
    'Need an education loan for studying abroad? EpiCred helps you secure hassle-free student loans with low interest rates and quick approvals. Compare options and apply today!',
  keywords: [
    'education loan',
    'study abroad loan',
    'student loans',
    'compare education loans',
    'secure loans',
    'low interest student loans',
    'fast approvals',
    'EpiCred',
  ],
  openGraph: {
    title: 'Education Loan Experts | EpiCred – Secure Your Study Abroad Funding',
    description:
      'Find the best education loan options with EpiCred. Compare interest rates, repayment plans, and eligibility criteria to finance your studies in India or abroad easily.',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1743768785/og-images/mzmcftstpnlckseqmosd.png',
        alt: 'Education Loans',
      },
    ],
  },
  alternates: {
    canonical: 'https://epicred.in/abroad-study-loan',
  },
};


const page = () => {
  return (
    <div>
      <Page/>
    </div>
  )
}

export default page
