import BankComparison from '@/components/bank-comparison-tool/bank-loan-comparison/page'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Compare Bank – Find the Best Bank for Your Study Loan',
    description:
        'Compare Banks from top banks for studying in India and abroad. Check interest rates, repayment terms, and eligibility to find the best study loan for your needs.',
    openGraph: {
        title: 'Compare Bank – Find the Best Bank for Your Study Loan',
        description:
            'Compare Banks from top banks for studying in India and abroad. Check interest rates, repayment terms, and eligibility to find the best study loan for your needs.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584463/og-images/efg5rnbqfzdckavpy0il.png',
                alt: 'Bank Comparison Image',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/bank-comparison-tool',
    },
}

export default function Page() {
    return (
        <div>
            <BankComparison />
        </div>
    )
}
