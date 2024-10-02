import React from 'react'
import Nav from '../../components/common/Nav'
import Countrypage from '../../components/country-page/CountryPage'
import About from '../../components/country-page/About'
import Reason from '../../components/country-page/Reason'
import Eligibility from '../../components/country-page/Eligibility'
import Footer from '../../components/common/Footer'
import TypesEducationLoan from '../../components/bank/TypesEducationLoan'
import Expenses from '../../components/bank/Expenses'
import Carousel from '@/components/country-page/Carousel'
import OrbitDocuments from '@/components/bank/OrbitDocuments'


const Page = () => {
  return (
    <div>
     <Nav>
     <Countrypage/>
     <About/>
     <Reason/>
     <Carousel/>
   <TypesEducationLoan/>
    <Expenses/>
    <Eligibility/>
    <OrbitDocuments/>
    <Footer/>
     </Nav>
    </div>
  )
}

export default Page
