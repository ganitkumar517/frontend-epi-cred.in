import React from 'react';
import Expert from '../../../../public/services/expert.svg'
import Simplified from '../../../../public/services/simplified.svg'
import Selection from '../../../../public/services/wide-selection.svg';
import Competetive from '../../../../public/services/competetive.svg';
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
    {
      id: 'panel1',
      title: 'Wide Selection of Lenders',
      imageSrc: Selection, 
      description: 'Access a diverse range of loan options from top banks and financial institutions all in one place. Compare features and benefits to make an informed choice.'
    },
    {
      id: 'panel2',
      title: 'Competitive Rates',
      imageSrc: Competetive, 
      description: 'Benefit from attractive interest rates and favorable terms designed to fit your financial needs.'
    },
    {
      id: 'panel3',
      title: 'Streamlined Process',
      imageSrc: Simplified, 
      description: 'Our user-friendly platform simplifies the application process, making it easier for you to secure funding quickly.'
    },
    {
      id: 'panel4',
      title: 'Expert Guidance',
      imageSrc: Expert, 
      description: 'Our team of experts is here to assist you in navigating your loan options and understanding the terms.'
    }
  ];

const WhyChooseDomestic = () => {
  return (
    <div>
      <WhyUsFeatures 
        heading="Why Choose Epicred for  " 
        highlight="Domestic Education Loans?"
        paragraph=""
        cardData={cardData} 
      />
    </div>
  );
};

export default WhyChooseDomestic;

