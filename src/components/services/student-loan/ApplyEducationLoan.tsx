import React from 'react';
import Choose from '../common/Choose';
import Approval from '../../../../public/services/easy-comparison.svg';
import Hassle from '../../../../public/services/Trusted-partner.svg';
import Offers from '../../../../public/services/home-delivery.svg';
import Quick from '../../../../public/services/support.svg';

const cardData = [
  {
    title: 'Submit Quick Application',
    imageSrc: Approval,
    description: 'Fill in basic details about your course, country/university(if abroad), and funding need through our easy form.'
  },
  {
    title: 'Connect With Experts ',
    imageSrc: Hassle,
    description: 'Our education loan expert will personally reach out to understand your goals, financial background, and preferences , so we can guide your better.'
  },
  {
    title: 'Home Delivery',
    imageSrc: Offers,
    description: 'After you choose your card, we make sure it gets delivered to your home.'
  },
  {
    title: 'Support',
    imageSrc: Quick,
    description: 'We are here to help you every step of the way to make your study abroad experience seamless.'
  }
];

const ApplyEducationLoan = () => {
  return (
    <div>
      <Choose 
        heading="Why Choose EpiCred for Your " 
        highlight="Forex Card?"
        paragraph="Seamless Currency Exchange, Secure Transactions, and Student-Friendly Benefits"
        cardData={cardData} 
      />
    </div>
  );
};

export default ApplyEducationLoan;

