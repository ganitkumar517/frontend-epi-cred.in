import React from 'react';
import Approval from '../../../../public/services/approval.svg';
import Hassle from '../../../../public/services/hassle.svg';
import Expert from '../../../../public/services/expert.svg'
import Simplified from '../../../../public/services/simplified.svg'
import ChooseLoan from './ChooseLoan';

const cardData = [
  {
    title: 'Multiple Lender',
    imageSrc: Simplified,
    description: 'No need to visit multiple websites. Get access to banks, NBFCs, and private lenders in one click.'
  },
  {
    title: 'Tailored Loan Options',
    imageSrc: Hassle,
    description: 'Compare and select loans based on your course, country, and financial preferences.'
  },
  {
    title: 'Expert Guidance',
    imageSrc: Expert,
    description: 'Our loan experts assist you in understanding the nuances of each offer.'
  }
];

const ChooseLoanAbroad = () => {
  return (
    <div>
      <ChooseLoan 
        heading="Why Choose" 
        highlight="Us?"
        paragraph="Here are top 3 reasons for choosing us"
        cardData={cardData} 
      />
    </div>
  );
};

export default ChooseLoanAbroad;

