import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '../../components/common/Banner'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import React from 'react'

const page = () => {
  return (
    <div>
      <Nav>
      <head>
                <title>Compare Education Loan Offers – Find the Best Study Loan Deal</title>
                <meta
                    name="description"
                    content="Compare education loan offers from top banks and lenders. Check interest rates, repayment options, and eligibility to find the best study loan for India and abroad."
                />
                <meta
                    property="og:title"
                    content="Compare Education Loan Offers – Find the Best Study Loan Deal"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584506/og-images/r2zr9qxhhiqvj1zvlmyb.png"/>
                <meta
                    property="og:description"
                    content="Compare education loan offers from top banks and lenders. Check interest rates, repayment options, and eligibility to find the best study loan for India and abroad."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/compare-loan-offers" />
            </head>
        <Banner title={<>Compare Loan Offers</>}
                        description={<>Compare Student loan options from various lenders for Master's</>}
                        imageSrc="/tools/Compare-loan.svg"
                    />
            <CompareTable/>
            <Footer/>
        </Nav>
      
    </div>
  )
}

export default page
