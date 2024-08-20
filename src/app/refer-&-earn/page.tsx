import Nav from '@/components/common/Nav'
import React from 'react'
import ReferBanner from '../../components/refer-earn/ReferBanner'

import Footer from '@/components/common/Footer'
import HowItWork from '@/components/refer-earn/HowItWork'
import TermsCondition from '@/components/refer-earn/TermsCondition'
import ReferLink from '@/components/refer-earn/ReferLink'

const page = () => {
  return (
    <Nav>
      <div className='home-page'>
        <ReferBanner />
        <ReferLink />
        <HowItWork />
        <TermsCondition />
      </div>
      <Footer />
    </Nav>
  )
}

export default page
