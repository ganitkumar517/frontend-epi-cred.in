import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '@/components/sop-generator/Banner'
import Steps from '@/components/sop-generator/Steps'
import YourSop from '@/components/sop-generator/YourSop'
import React from 'react'

const page = () => {
  return (
    <div>
      <Nav>
        <Banner/>
        <div className='flex '>
            <div className='w-2/3 '><Steps/></div>
            <div className='w-1/3'> <YourSop/></div>
        </div>
        <Footer/>
      </Nav>
    </div>
  )
}

export default page
            
            
           
