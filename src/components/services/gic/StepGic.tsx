import React from 'react'
import Consultation from '../../../../public/services/consultation.svg'
import Application from '../../../../public/services/application.svg'
import Documentation from '../../../../public/services/documentation.svg'
import Funding from '../../../../public/services/funding.svg'
import Tracking from '../../../../public/services/tracking.svg'
import StepGuide from '../common/StepGuide'

const StepGic = () => {

    const cardData = [
        {
            title: '1. Consultant',
            imageSrc: Consultation, 
            description: 'Initial consultation with EpiCreds experts',
            backgroundColor: '#E2E2FF',
        },
        {
            title: '2. Documentation',
            imageSrc: Documentation, 
            description: 'Gathering required documents.',
            backgroundColor: '#FFD6CE',
        },
        {
            title: '3. Application',
            imageSrc: Application, 
            description: 'Assistance with filling out the GIC application.',
            backgroundColor: '#EBFDFF',
        },
        {
            title: '4. Funding',
            imageSrc: Funding, 
            description: 'Guidance on funding options and currency exchange.',
            backgroundColor: '#FFFBD8',
        },
        {
            title: '5. Tracking',
            imageSrc: Tracking, 
            description: 'Updates on the application status.',
            backgroundColor: '#FFE7F0',
        }]
  return (
   <StepGuide
          heading="Step by Step "
          highlight="Guide"
          description1="Navigate Your GIC Application with Ease" 
          cardData={cardData} />
  )
}

export default StepGic
