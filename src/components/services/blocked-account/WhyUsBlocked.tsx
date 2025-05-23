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
      description: 'Our team of financial experts are here at every step of the process. No matter where you’re headed, our expert services are here to ensure your relocation is smooth and hassle-free.'
    },
    {
      title: 'Fast Processing',
      imageSrc: Process,
      description: 'Long gone are the days of weeks on anticipation. With us get your loan approved within a few minutes!'
    },
    {
      title: 'Transparent Process',
      imageSrc: Simplified,
      description: 'Say no to hidden charges with EpiCred today. We make sure to communicate every charge and every fee before you pay it.'
    },
    {
      title: 'Affordable Options',
      imageSrc: Affordable,
      description: 'We believe everyone deserves the opportunity to chase their dreams without a financial burden. We have got something for everyone!'
    },
    
    
  ];
  return (
    <div>
      <WhyUs
        heading="Why Choose"
        highlight="Epicred?"
         description1=""
        processData={processData} />
    </div>
  )
}

export default WhyUsBlocked
