import React from 'react'
import WhyUs from '../common/WhyUs';
import Expert from '../../../../public/services/expert.svg'
import GIC from '../../../../public/services/gic.svg'
import Simplified from '../../../../public/services/simplified.svg'
import Process from '../../../../public/services/process.svg'
import Trusted from '../../../../public/services/Trusted-partner.svg'
import Seamless from '../../../../public/services/seamless-coordination.svg'
import Affordable from '../../../../public/services/affordable-options.svg'
import Indian from '../../../../public/services/indian-focused.svg'



const WhyUsBlocked = () => {
  const processData = [
    {
      title: 'Expert Guidance',
      imageSrc: Expert,
      description: 'Our experienced team provides personalized guidance and support throughout the GIC application process.'
    },
    {
      title: 'Transparent Process',
      imageSrc: Simplified,
      description: 'We ensure clear communication and provide regular updates at every stage of the process.'
    },
    {
      title: 'Fast Processing',
      imageSrc: Process,
      description: 'Enjoy efficient application and approval times for a smooth and swift GIC process.'
    },
    {
      title: 'Affordable Options',
      imageSrc: Affordable,
      description: 'We offer the best pricing options for Indian students, ensuring affordability without compromising quality.'
    },
  ];
  return (
    <div>
      <WhyUs
        heading="Why "
        highlight="Us?"
         description1="Trusted Solutions for Hassle-Free Blocked Account Setup"
        processData={processData} />
    </div>
  )
}

export default WhyUsBlocked
