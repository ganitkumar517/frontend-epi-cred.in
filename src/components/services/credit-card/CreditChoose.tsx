import React from 'react';
import Choose from '../common/Choose';
import Approval from '../../../../public/services/approval.svg';
import Hassle from '../../../../public/services/hassle.svg';
import Offers from '../../../../public/services/offers.svg';
import Quick from '../../../../public/services/quick.svg';

const cardData = [
  {
    title: 'Easier Approval',
    imageSrc: Approval,
    description: 'We use your Indian credit score to help you get approved for U.S. credit cards.'
  },
  {
    title: 'No Hassle',
    imageSrc: Hassle,
    description: 'No need to search for banks—we connect you with the best options.'
  },
  {
    title: 'Personalized Offers',
    imageSrc: Offers,
    description: 'We recommend cards tailored to your needs, with higher limits and better rewards.'
  },
  {
    title: 'Quick Process',
    imageSrc: Quick,
    description: 'Apply online in 5 minutes, without needing a U.S. credit score or SSN.'
  }
];

const CreditChoose = () => {
  return (
    <div>
      <Choose 
        heading="Why Choose" 
        highlight="EpiCred?"
        paragraph="Simplifying U.S. Credit Cards for Indian Students Abroad"  
        cardData={cardData} 
      />
    </div>
  );
};

export default CreditChoose;

