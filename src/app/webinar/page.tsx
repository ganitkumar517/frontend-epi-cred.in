import Nav from '@/components/common/Nav'
import Card from '@/components/webinar/Card'
import CheckoutResources from '@/components/webinar/CheckoutResources'
import ContactUs from '@/components/webinar/ContactUs'
import Footer from '@/components/webinar/Footer'
import Invite from '@/components/webinar/Invite'
import JoinUs from '@/components/webinar/JoinUs'
import Webinar from '@/components/webinar/Webinar'
import React from 'react'

const page = () => {
  return (
    <Nav>
      <div className='home-page'>
        <Webinar />
        <Card />
        <CheckoutResources />
        <JoinUs />
        <ContactUs />
        <Invite />
        <Footer />
      </div>
    </Nav>
  )
}

export default page
