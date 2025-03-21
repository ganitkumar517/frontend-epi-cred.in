import React from 'react'
import Budgetplanner from '@/components/budget-planner/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Epicred Student Budget Planner – Manage Your Education Expenses Smartly',
    description:
        "Plan your finances effectively with Epicred's Budget Calculator. Track your expenses and income to create a clear budget plan.",
    openGraph: {
        title: 'Epicred Student Budget Planner – Manage Your Education Expenses Smartly',
        description:
            "Plan your finances effectively with Epicred's Budget Calculator. Track your expenses and income to create a clear budget plan.",
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584475/og-images/od71xdhdajyied33livg.png',
                alt: 'Epicred Budget Planner',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/budget-calculator',
    },
}

const Page = () => {
    return <Budgetplanner />
}

export default Page
