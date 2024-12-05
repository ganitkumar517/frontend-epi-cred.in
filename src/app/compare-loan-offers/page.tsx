import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '../../components/common/Banner'
import CompareTable from '@/components/compare-loan-offers/CompareTable'
import React from 'react'

const page = () => {
  return (
    <div>
        <Nav>
        <Banner title={<>Compare Loan Offers</>}
                        description={<>Compare Student loan options from various lenders for Master's</>}
                        imageSrc="/tools/Compare-loan.svg"
                    />
            <CompareTable/>
            <Footer/>
        </Nav>
      
    </div>
  )
}

export default page
