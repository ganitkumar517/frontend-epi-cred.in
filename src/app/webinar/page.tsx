import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Card from '@/components/webinar/Card'
import CheckoutResources from '@/components/webinar/CheckoutResources'
import ContactUs from '@/components/webinar/ContactUs'
import Foot from '@/components/webinar/Foot'
import Invite from '@/components/webinar/Invite'
import JoinUs from '@/components/webinar/JoinUs'
import Webinar from '@/components/webinar/Webinar'
import React from 'react'

const page = () => {
  return (
   <Nav>
    <Webinar/>
    <Card/>
    <CheckoutResources/>
    <JoinUs/>
   
    <div className='pb-64'>
    <ContactUs/>
    </div>

    <Invite/>
    <Foot/>
   </Nav>
  )
}

export default page
