import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/common/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Ultimate Student Packing List for Study Abroad',
    description:
        'Pack smart for your study abroad journey with our essential checklist. Ensure you have everything you need before departure.',
    openGraph: {
        title: 'Ultimate Student Packing List for Study Abroad',
        description:
            'Pack smart for your study abroad journey with our essential checklist. Ensure you have everything you need before departure.',
        type: 'website',
        images: [
            {
                url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584440/og-images/zkaif346g9tpm5fa0s7r.png',
                alt: 'Student Packing List',
            },
        ],
    },
    alternates: {
        canonical: 'https://epicred.in/student-packing-list',
    },
}

const Page = () => {
    return (
        <div>
            <Nav>
                <Banner
                    title={<>Student Packing List Generator</>}
                    description={<>Create a custom packing list for your study abroad trip.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/services/d0he7kvqwrqj1n6ngmjs.svg"
                />
                <PackingList />
                <Footer />
            </Nav>
        </div>
    )
}

export default Page
