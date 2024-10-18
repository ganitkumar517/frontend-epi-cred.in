import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import Banner from '../../components/common/Banner'
import PackingList from '@/components/student-packing-list/PackingList'
import React from 'react'

const page = () => {
  return (
    <div>
        <Nav>
        <Banner title={<>Student Packing List <br/>Generator</>}
                        description={<>Create a custom packing list for your study abroad trip.</>}
                        imageSrc="/services/packing-list.svg"
                    />
            <PackingList/>
            
            <Footer/>
        </Nav>
      
    </div>
  )
}

export default page
