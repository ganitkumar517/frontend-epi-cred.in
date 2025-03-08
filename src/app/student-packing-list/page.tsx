import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '../../components/common/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import React from 'react'

const page = () => {
  return (
    <div>
      <head>
                <title>Ultimate Student Packing List for Study Abroad</title>
                <meta
                    name="description"
                    content="Pack smart for your study abroad journey with our essential checklist. Ensure you have everything you need before departure."
                />
                <meta
                    property="og:title"
                    content="Ultimate Student Packing List for Study Abroad"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741433820/og-images/odt8twyigdkwo0top8dg.svg"/>
                <meta
                    property="og:description"
                    content="Pack smart for your study abroad journey with our essential checklist. Ensure you have everything you need before departure."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/student-packing-list" />
            </head>
      <Nav>
        <Banner title={<>Student Packing List Generator</>}
          description={<>Create a custom packing list for your study abroad trip.</>}
          imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/services/d0he7kvqwrqj1n6ngmjs.svg"
        />
        <PackingList />

        <Footer />
      </Nav>

    </div>
  )
}

export default page
