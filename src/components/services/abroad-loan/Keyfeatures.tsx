import React from 'react';
import Flexible from '../../../../public/services/flexible.svg';
import Competetive from '../../../../public/services/competetive.svg';
import Moratorium from '../../../../public/services/moratorium.svg';
import Unsecured from '../../../../public/services/unsecured.svg';
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
    {
      id: 'panel1',
      title: 'Flexible Repayment Plans',
      imageSrc: Flexible, 
      description: 'Choose from a variety of repayment options that suit your career goals.'
    },
    {
      id: 'panel2',
      title: 'Competitive Interest Rates',
      imageSrc: Competetive, 
      description: 'Access exclusive interest rates and benefits from our partnered lenders.'
    },
    {
      id: 'panel3',
      title: 'Moratorium Period',
      imageSrc: Moratorium, 
      description: 'Defer your loan repayments until after you graduate.'
    },
    {
      id: 'panel4',
      title: 'Unsecured Loans',
      imageSrc: Unsecured, 
      description: 'No collateral? No problem. Get up to INR 30 lakhs without security.'
    }
  ];

const KeyFeatures = () => {
  return (
    <div>
      <WhyUsFeatures 
        heading="Key " 
        highlight="Features"
        paragraph="Tailored Loan Solutions for Every Student"
        cardData={cardData} 
      />
    </div>
  );
};

export default KeyFeatures;

