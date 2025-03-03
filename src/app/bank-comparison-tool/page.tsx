import BankComparison from '@/components/bank-comparison-tool/bank-loan-comparison/page'
import React from 'react'

export default function page() {
    return (
        <div>
             <head>
                <title>Compare Bank – Find the Best Bank for Your Study Loan</title>
                <meta
                    name="description"
                    content="Compare Banks from top banks for studying in India and abroad. Check interest rates, repayment terms, and eligibility to find the best study loan for your needs"
                />
                <meta
                    property="og:title"
                    content="Compare Bank – Find the Best Bank for Your Study Loan"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/h_320,w_320/tools/our-tools/cx2v61mecnuzerx9lehz.svg"/>
                <meta
                    property="og:description"
                    content="Compare Banks from top banks for studying in India and abroad. Check interest rates, repayment terms, and eligibility to find the best study loan for your needs"
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/bank-comparison-tool" />
            </head>
            <BankComparison />
        </div>
    )
}
