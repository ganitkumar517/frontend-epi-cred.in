import React from 'react'
import WhyUs from '../common/WhyUs';
import Expert from '../../../../public/services/expert.svg'
import ZeroProcessing from '../../../../public/services/zero-processing.svg'
import Simplified from '../../../../public/services/simplified.svg'
import Process from '../../../../public/services/process.svg'
import Customer from '../../../../public/services/customer-satisfaction.svg'
import Trusted from '../../../../public/services/Trusted-partner.svg'


const WhyUsGic = () => {
  const processData = [
    {
      title: 'Expert Guidance',
      imageSrc: Expert, 
      description: 'Our experienced team provides personalized guidance and support throughout the GIC application process.'
    },
    {
      title: 'Simplified Process',
      imageSrc: Simplified, 
      description: 'We streamline the application process, saving you time and effort.'
    },
    {
      title: 'Fast Processing',
      imageSrc: Process, 
      description: 'Benefit from our efficient and expedited GIC application services.'
    },
    {
      title: 'Zero Processing Fees',
      imageSrc: ZeroProcessing, 
      description: 'The service is free of cost. Also, there are no processing fees for foreign currencies.'
    },
    {
      title: 'Trusted Partner',
      imageSrc: Trusted, 
      description: 'Count on EpiCred as your reliable partner for securing your Canadian study permit.'
    },
    {
      title: 'Customer Satisfaction',
      imageSrc: Customer, 
      description: 'Our commitment to customer satisfaction is evident in our positive testimonials and reviews.'
    }
  ];
  return (
    <div>
      <WhyUs
      heading="Why " 
      highlight="Us?"
      description1=" Trusted Support for a Smooth GIC Application Process  "
      processData={processData} />
    </div>
  )
}

export default WhyUsGic
