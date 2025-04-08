import React from 'react'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/common/Banner'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import type { Metadata } from 'next'
import ToolBanner from '@/components/common/ToolBanner'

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
            <ToolBanner
                                                          title="COMPARE LOAN OFFER"
                                                          listItems={[
                                                            "Side-by-side lender comparison",
                                                            "Lowest interest rates & charges",
                                                            "Filter by loan amount & tenure",
                                                            "Instant eligibility check",
                                                          ]}
                                                          button1Text="Compare Now"
                                                          rightImageSrc="/refer-earn/banner-pic.png"
                                                          absoluteImageSrc="/refer-earn/compare.png"
                                                          absoluteImageWidth={320}
                                                          absoluteImageHeight={320}
                                                        />
            <CompareTable />
            <Footer />
                </Nav>
        </div>
    )
}

export default Page
