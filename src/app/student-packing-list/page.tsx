import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/common/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import React from 'react'
import type { Metadata } from 'next'
import ToolBanner from '@/components/common/ToolBanner'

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
                <ToolBanner
                                       title="STUDENT PACKING LIST GENERATOR"
                                       listItems={[
                                         "Personalized packing checklist",
                                         "Country-specific recommendations",
                                         "Never forget essentials",
                                         "Downloadable and editable list",
                                       ]}
                                       button1Text="Calculate ROI"
                                       rightImageSrc="/refer-earn/banner-pic.png"
                                       absoluteImageSrc="/refer-earn/packing.png"
                                       absoluteImageWidth={350}
                                       absoluteImageHeight={300}
                                     />
                <PackingList />
                <Footer />
            </Nav>
        </div>
    )
}

export default Page
