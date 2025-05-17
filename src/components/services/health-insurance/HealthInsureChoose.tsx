import React from 'react';
import Choose from '../common/Choose';
import Approval from '../../../../public/services/easy-comparison.svg';
import Hassle from '../../../../public/services/Trusted-partner.svg';
import Offers from '../../../../public/services/home-delivery.svg';
import Quick from '../../../../public/services/support.svg';

const cardData = [
  {
    title: 'Comprehensive Coverage',
    imageSrc: Approval,
    description: 'With EpiCred you get a tailored health insurance plan covering all your needs. Our team structures the best possible deal for you.'
  },
  {
    title: 'Premium Affordability',
    imageSrc: Hassle,
    description: 'Our plans are pocket-friendly for international students. We understand that moving abroad can be a financial burden hence our plans are student-friendly.'
  },
  {
    title: 'Expert Advice',
    imageSrc: Offers,
    description: 'EpiCred’s globally trusted partners have helped thousands of students stationed worldwide. Talk to our experts today and get industry-niche advice on how to navigate your medical expenses.'
  },
  {
    title: 'Tailored Insurance Plan',
    imageSrc: Quick,
    description: 'EpiCred provides coverage on pre-existing conditions as well. Talk to our experts to figure out the best lender and plan type providing coverage for your medical condition.'
  },
  {
    title: 'Support throughout the years',
    imageSrc: Quick,
    description: 'Our dedicated team is there for you even after you move abroad. EpiCred strives to provide around-the-clock customer support assisting you through your queries and emergencies.'
  }
];

const HealthInsureChoose = () => {
  return (
    <div>
      <Choose 
        heading="Why Choose EpiCred for " 
        highlight="Health Insurance?"
        paragraph=""
        cardData={cardData} 
      />
    </div>
  );
};

export default HealthInsureChoose;

