import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/student-packing-list/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import Summary from '@/components/student-packing-list/Summary'
import React from 'react'

const page = () => {
  return (
    <div>
        <Nav>
            <Banner/>
            <PackingList/>
            
            <Footer/>
        </Nav>
      
    </div>
  )
}

export default page
