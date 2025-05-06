import React from 'react';
import Hidden from '../../../../public/services/hidden.svg';
import Preadmission from '../../../../public/services/pre-admission.svg'
import VisaProof from '../../../../public/services/visa-proof.svg'
import ChooseLoan from './ChooseLoan';

const cardData = [
  {
    title: 'Forex Card',
    imageSrc: Hidden,
    description: 'Full transparency on fees, interest rates, and loan terms.'
  },
  {
    title: 'Credit Card US',
    imageSrc: Preadmission,
    description: 'Need a loan before getting an admission letter? We will get you the best deals.'
  },
  {
    title: 'Health Insurance',
    imageSrc: VisaProof,
    description: 'Use your education loan sanction letter as proof of funds for visa applications.'
  }
];

const OurServices = () => {
  return (
    <div>
      <ChooseLoan 
        heading="Our" 
        highlight="Services"
        paragraph="Exclusive Perks for Your International Journey"
        cardData={cardData} 
      />
    </div>
  );
};

export default OurServices;

