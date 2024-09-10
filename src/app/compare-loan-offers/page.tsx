import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/compare-loan-offers/Banner'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import React from 'react'

const page = () => {
  return (
    <div>
        <Nav>
            <Banner/>
            <CompareTable/>
            <Footer/>
        </Nav>
      
    </div>
  )
}

export default page
