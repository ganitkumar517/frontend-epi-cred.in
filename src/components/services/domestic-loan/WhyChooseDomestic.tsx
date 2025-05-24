import React from 'react';
import Expert from '../../../../public/services/necessery-doc.png'
import Simplified from '../../../../public/services/simplified.svg'
import Selection from '../../../../public/services/wide-selection.svg';
import Competetive from '../../../../public/services/research.png';
import Loan from '../../../../public/services/loan-disburse.png';
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
    {
      id: 'panel1',
      title: 'Research And Choose A Lender',
      imageSrc: Competetive, 
      description: 'Compare interest rates, eligibility, and terms from various banks and NBFCs.'
    },
    {
      id: 'panel2',
      title: 'Check Eligibility',
      imageSrc: Selection, 
      description: 'Ensure you meet criteria (Indian citizen, age, academic qualification, and admission to a recognized institution.'
    },
    {
      id: 'panel3',
      title: 'Fill The Application',
      imageSrc: Simplified, 
      description: 'Obtain and complete the application form online or at the bank branch.'
    },
    {
      id: 'panel4',
      title: 'Necessary Documents',
      imageSrc: Expert, 
      description: 'Obtain and complete the application form online or at the bank branch.'
    },
    {
      id: 'panel4',
      title: 'Loan Disbursement',
      imageSrc: Loan, 
      description: 'Wait for loan approval after document verification; a co-borrower/ guarant or is usually required '
    }
  ];

const WhyChooseDomestic = () => {
  return (
    <div>
      <WhyUsFeatures 
        heading="How To Apply For An  " 
        highlight="Education Loan In India"
        paragraph="Here’s how to apply for an education loan in India: "
        cardData={cardData} 
      />
    </div>
  );
};

export default WhyChooseDomestic;

