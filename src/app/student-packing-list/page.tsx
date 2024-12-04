import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '../../components/common/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import React from 'react'

const page = () => {
  return (
    <div>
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
