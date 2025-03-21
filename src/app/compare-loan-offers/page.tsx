import React from 'react'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/common/Banner'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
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
          <Nav>
            <Banner
                title={<>Compare Loan Offers</>}
                description={
                  <>Compare Student loan options from various lenders for Master's</>
                }
                imageSrc="/tools/Compare-loan.svg"
            />
            <CompareTable />
            <Footer />
                </Nav>
        </div>
    )
}

export default Page
