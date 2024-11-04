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
                        description={<>Understanding Credit Cards in the USA: Your Financial Powerhouse</>}
                        imageSrc="/tools/Compare-loan.svg"
                    />
            <CompareTable/>
            <Footer/>
        </Nav>
      
    </div>
  )
}

export default page
