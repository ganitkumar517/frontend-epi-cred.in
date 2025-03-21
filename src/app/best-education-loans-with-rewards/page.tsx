import React from 'react'
import ExploreMore from '@/components/explore-more/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Refer & Earn with EpiCred – Help Friends, Get Rewarded!',
    description:
        'Refer friends to EpiCred and earn exciting rewards! Help them secure the best education loan for studying in India or abroad while you enjoy exclusive benefits. Start referring now!',
    openGraph: {
        title: 'Refer & Earn with EpiCred – Help Friends, Get Rewarded!',
        description:
            'Refer friends to EpiCred and earn exciting rewards! Help them secure the best education loan for studying in India or abroad while you enjoy exclusive benefits. Start referring now!',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg',
                alt: 'Refer & Earn with EpiCred',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/best-education-loans-with-rewards',
    },
}

export default function Page() {
    return (
        <div>
            <ExploreMore />
        </div>
    )
}
