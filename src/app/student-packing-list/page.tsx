
import StudentPack from '@/components/student-packing-list/page'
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
           <StudentPack/>
        </div>
    )
}

export default Page
