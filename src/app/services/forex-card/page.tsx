import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import Services from '@/components/services/common/Services';
import Review from '@/components/services/common/Review';
import ForexChoose from '@/components/services/forexCard/ForexChoose';
import ForexTable from '@/components/services/forexCard/ForexTable';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
          <Banner title={<>Forex Cards</>}
            description={<>Understanding Forex Cards: Your Global Money Companion</>}
            imageSrc="/services/forex-card.svg"
          />
          <History 
                heading="Compare and Get the Best Forex Card for Study Abroad"
                highlight=""
                description1="If you are going to study in another country, you will need money to pay for things like food, books, and transportation. But using your Indian bank card in another country can be expensive because of extra fees. That's where a Forex Card helps!"
                description2="A Forex Card is a special card that lets you use Indian money in other countries. You can add money to it in India, and then use it when you're abroad, without paying high fees."
            />
          <ForexChoose/>
          <ForexTable/>
          <Services/>
          <Review/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page
