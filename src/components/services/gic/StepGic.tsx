import React from 'react'
import Consultation from '../../../../public/country-page/consult.png'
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
            description: 'Begin your GIC application by contacting EpiCred. We"ll connect you with authorized banks and guide you through the process.',
            backgroundColor: '#F0F5CC',
        },
        {
            title: '2. Documentation',
            imageSrc: Documentation, 
            description: 'Choose the right bank and complete the registration on the official bank platform with our expert assistance.',
            backgroundColor: '#DEFFD3',
        },
        {
            title: '3. Application',
            imageSrc: Application, 
            description: 'Set up your GIC account and receive instructions to remit the funds (typically CAD 20,635)..',
            backgroundColor: '#CBE8FF',
        },
        {
            title: '4. Funding',
            imageSrc: Funding, 
            description: 'Transfer the required amount using your preferred method. Upon successful payment, you"ll receive your GIC certificate.',
            backgroundColor: '#E9E7FF',
        },
        {
            title: '5. Tracking',
            imageSrc: Tracking, 
            description: 'Arrive in Canada and activate your account at the chosen bank branch by presenting your passport, study permit, and other necessary documents.',
            backgroundColor: '#FBD2D4',
        }]
  return (
   <StepGuide
          heading="How Do You Purchase A   "
          highlight="GIC Account To Study In Canada?"
          description1="Navigate Your GIC Application with Ease" 
          cardData={cardData} />
  )
}

export default StepGic
