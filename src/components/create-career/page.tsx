import React from 'react'
import Banner from './Banner'
import Nav from '../common/Nav'
import Footer from '../common/Footer'
import CareerTextField from './CareerTextField'

const page = () => {
  return (
    <div>
        <Nav>
            <div className='home-page'>
      <Banner/>
      <CareerTextField/>

            </div>
      <Footer/>
        </Nav>
    </div>
  )
}

export default page
