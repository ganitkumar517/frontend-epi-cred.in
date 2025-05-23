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
      description: 'Now, you can say goodbye to unnecessary visits! Our team of experts will assist you every step of the way. '
    },
    {
      title: 'Hassle-Free Documentation',
      imageSrc: Simplified, 
      description: 'No more worrying about paperwork. Just leave it to us! We"ll handle your documents with care to ensure accuracy and avoid errors.'
    },
    {
      title: 'Easy and Simple Process',
      imageSrc: Process, 
      description: 'Relax and enjoy the application process without the burden of complexities. We"ve made things easier for you.'
    },
    {
      title: 'Proven Success',
      imageSrc: ZeroProcessing, 
      description: 'We have already supported many students, and our expertise speaks for itself. Join the many who trusted us to achieve their dreams!'
    },
  ];
  return (
    <div>
      <WhyUs
      heading="Why " 
      highlight="Us?"
      description1="   "
      processData={processData} />
    </div>
  )
}

export default WhyUsGic
