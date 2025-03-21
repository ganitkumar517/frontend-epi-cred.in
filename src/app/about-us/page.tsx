import AboutUs from '@/components/about-us/AboutUs'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'About Us – Empowering Education Financing with EpiCred',
    description:
        'Learn about EpiCred, your trusted partner in education loans. We help students secure the best study loans for India and abroad with easy comparisons and seamless applications.',
    openGraph: {
        title: 'About Us – Empowering Education Financing with EpiCred',
        description:
            'Learn about EpiCred, your trusted partner in education loans. We help students secure the best study loans for India and abroad with easy comparisons and seamless applications.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png',
                alt: 'EpiCred About Us Image',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/about-us',
    },
}

export default function Page() {
    return (
        <div>
            <AboutUs />
        </div>
    )
}
