import React from 'react'
import Nav from '../common/Nav'
import Banner from './Banner'
import Footer from '../common/Footer'
import Benefits from './Benefits'
import CareerOpenings from './CareerOpenings'

const page = () => {
  return (
    <div>
    <Nav>
      <Banner />
      <Benefits/>
      <CareerOpenings/>
     <Footer/>
      </Nav>
    
  </div>
  )
}

export default page
