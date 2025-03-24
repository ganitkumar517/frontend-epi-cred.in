import React from 'react'
import CareerPage from '@/components/career-page/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Join EpiCred – Build Your Career in Education Finance',
    description:
        'Explore exciting career opportunities at EpiCred! Join our team and help students secure the best education loans for studying in India and abroad. Apply now and grow with us!',
    openGraph: {
        title: 'Join EpiCred – Build Your Career in Education Finance',
        description:
            'Explore exciting career opportunities at EpiCred! Join our team and help students secure the best education loans for studying in India and abroad. Apply now and grow with us!',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png',
                alt: 'EpiCred Career Page',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/career',
    },
}

export default function Page() {
    return (
        <div>
            <CareerPage />
        </div>
    )
}
