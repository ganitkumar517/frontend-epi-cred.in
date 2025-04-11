import React from 'react'
import CompareLoan from '@/components/compare-loan-offers/page'
import type { Metadata } from 'next'


export const metadata: Metadata = {
    title: 'Compare Education Loan Offers – Find the Best Study Loan Deal',
    description:
        'Compare education loan offers from top banks and lenders. Check interest rates, repayment options, and eligibility to find the best study loan for India and abroad.',
    openGraph: {
        title: 'Compare Education Loan Offers – Find the Best Study Loan Deal',
        description:
            'Compare education loan offers from top banks and lenders. Check interest rates, repayment options, and eligibility to find the best study loan for India and abroad.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584506/og-images/r2zr9qxhhiqvj1zvlmyb.png',
                alt: 'Compare Education Loan Offers',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/compare-loan-offers',
    },
}

const Page = () => {
    return (
        <div>
          <CompareLoan/>
        </div>
    )
}

export default Page
