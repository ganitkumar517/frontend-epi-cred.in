import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import CreditCardNeed from '@/components/services/credit-card/CreditCardNeed';
import Benefits from '@/components/services/credit-card/Benefits';
import GetStarted from '@/components/services/credit-card/GetStarted';
import Services from '@/components/services/common/Services';
import Review from '@/components/services/common/Review';
import CreditChoose from '@/components/services/credit-card/CreditChoose';

const page = () => {
  return (
    <div>
      <Nav>
      <div className='home-page'>
          <Banner title={<>Credit Card USA</>}
            description={<>Understanding Credit Cards in the USA: Your Financial Powerhouse</>}
            imageSrc="/services/credit-card.svg"
          />
          <History 
                heading="Indian Credit History to U.S."
                highlight="Credit Card"
                description1="When you move to the U.S., you need a credit card to do many important things like renting a house, buying a car, getting a phone plan, or even getting a job. EpiCred, in partnership with Zolve, helps you use your Indian credit history to get a U.S. credit card with just few simple steps."
                description2="Get a head start on your financial journey and build a strong U.S. credit score right from the beginning."
            />
          <CreditCardNeed/>
          <CreditChoose/>
          <Benefits/>
          <GetStarted/>
          <Services/>
          <Review/>
          </div>
          <Footer/>
      </Nav>
    </div>
  )
}

export default page
