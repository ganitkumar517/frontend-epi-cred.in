import React from 'react';
import Choose from '../common/Choose';
import Approval from '../../../../public/services/easy-comparison.svg';
import Hassle from '../../../../public/services/Trusted-partner.svg';
import Offers from '../../../../public/services/home-delivery.svg';
import Quick from '../../../../public/services/support.svg';

const cardData = [
  {
    title: 'Easy Comparison',
    imageSrc: Approval,
    description: 'We help you compare different Forex Cards from trusted banks to find the most suitable one for you.'
  },
  {
    title: 'Trusted Partners',
    imageSrc: Hassle,
    description: 'We work with reliable partrners like Niyo, WSFX, HDFC, and ICICI to give you good options.'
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

const ForexChoose = () => {
  return (
    <div>
      <Choose 
        heading="Why Choose EpiCred for Your " 
        highlight="Forex Card?"
        paragraph="EpiCred makes it super easy to find the best Forex Card. We help you compare cards from different Forex card providers, like Niyo, WSFX, HDFC, and ICICI. You can pick the card that costs less and gives you the best benefits. After choosing, the card will be delivered right to your home."
        cardData={cardData} 
      />
    </div>
  );
};

export default ForexChoose;

