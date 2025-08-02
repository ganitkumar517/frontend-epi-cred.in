import React from 'react';
import Choose from '../common/Choose';
import Approval from '../../../../public/services/easy-comparison.webp';
import Hassle from '../../../../public/services/Trusted-partner.webp';
import Offers from '../../../../public/services/home-delivery.webp';
import Quick from '../../../../public/services/support.webp';

const cardData = [
  {
    title: 'Compare & Choose the Best Card',
    imageSrc: Approval,
    description: 'First and foremost, we will help you compare Forex cards from trusted banks and find the one that fits your needs.'
  },
  {
    title: 'Reliable Partners',
    imageSrc: Hassle,
    description: 'We work with Niyo, WSFX, HDFC, and ICICI, and this simply means that you are going to get the best options with top benefits.'
  },
  {
    title: 'Convenience',
    imageSrc: Offers,
    description: 'Once you choose a card, we handle everything to get it delivered to your home.'
  },
  {
    title: 'Expert Support',
    imageSrc: Quick,
    description: 'We will be guiding you at every step, making sure it is a smooth and stress-free process.'
  }
];

const ForexChoose = () => {
  return (
    <div>
      <Choose
        heading="Why Should You Choose   "
        highlight="EpiCred For Your Forex Card"
        paragraph="Purchasing a Forex card might seem simple; however, it is a complex process with a lot of time-consuming efforts. Shortlisting different banks, being cautious of extra charges, getting the best exchange rate, and going through lengthy documentation are required. On top of that, choosing a wrong card can lead to extra charges, limited usage, and possible security risk while traveling abroad for study. "
        cardData={cardData}
      />
    </div>
  );
};

export default ForexChoose;

