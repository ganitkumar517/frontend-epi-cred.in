import Nav from '@/components/common/Nav'
import RotatingWheel from '@/components/rotate/RotatingWheel'
import Card from '@/components/webinars/Card'
import CheckoutResources from '@/components/webinars/CheckoutResources'
import ContactUs from '@/components/webinars/ContactUs'
import Footer from '@/components/webinars/Footer'
import Invite from '@/components/webinars/Invite'
import JoinUs from '@/components/webinars/JoinUs'
import Webinar from '@/components/webinars/Webinar'
import React from 'react'

const page = () => {
  return (
    <Nav>
      <div className="home-page relative">
        <Webinar />
        <Card />
        <div className=''>

        <CheckoutResources />
        </div>

        {/* Prevent Overlapping */}
        <div className="relative z-10 min-h-screen flex flex-col justify-center ">
          <RotatingWheel />
        </div>

        {/* Extra spacing to prevent overlapping */}
        <div className="mt-[1000px]"> 
          <JoinUs />
          <ContactUs />
          <Invite />
        </div>
      </div>

      <Footer />
    </Nav>
  )
}

export default page
