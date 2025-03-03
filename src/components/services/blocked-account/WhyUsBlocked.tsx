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
      title: 'Indian-Focused',
      imageSrc: Indian,
      description: 'We understand the unique needs of Indian students and provide tailored services to meet those needs.'
    },
    {
      title: 'Seamless Coordination',
      imageSrc: Seamless,
      description: 'Efficient handling of the entire process with Coracle, ensuring everything runs smoothly.'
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
    {
      title: 'Reliable Support',
      imageSrc: Trusted,
      description: 'Our team is dedicated to providing reliable assistance at every step of the GIC application process.'
    }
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
