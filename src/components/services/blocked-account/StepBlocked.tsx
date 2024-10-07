import React from 'react'
import Consultation from '../../../../public/services/consultation.svg'
import Confirmation from '../../../../public/services/confirmation.svg'
import Documentation from '../../../../public/services/documentation.svg'
import Fund from '../../../../public/services/fund.svg'
import Account from '../../../../public/services/account.svg'
import StepGuide from '../common/StepGuide'

const StepBlocked = () => {

    const cardData = [
        {
            title: '1. Contact Us',
            imageSrc: Consultation, 
            description: 'Reach out to our team for a consultation.',
            backgroundColor: '#E2E2FF',
          },
          {
            title: '2. Gather Documents',
            imageSrc: Documentation, 
            description: 'We\'ll guide you on the necessary documents to gather.',
            backgroundColor: '#FFD6CE',
          },
          {
            title: '3. Open Account',
            imageSrc: Account, 
            description: 'We\'ll assist you in opening a blocked account with Coracle.',
            backgroundColor: '#CBE8FF',
          },
          {
            title: '4. Fund the Account',
            imageSrc: Fund, 
            description: 'Transfer the required funds to the blocked account.',
            backgroundColor: '#FFFBD8',
          },
          {
            title: '5. Receive Confirmation',
            imageSrc: Confirmation, 
            description: 'Get confirmation of your successful account setup.',
            backgroundColor: '#FFE7F0',
          },
          ]
  return (
    <div className='flex flex-col justify-center items-center'>

        <StepGuide
               heading="How it "
               highlight="works?"
               cardData={cardData} />
               <p className='text-2xl py-3'><span className='text-gradient'>That’s it!</span> Let us handle the complexities while you focus on your studies.  </p>
    </div>
  )
}


export default StepBlocked
