import React from 'react';
import Hidden from '../../../../public/services/hidden.webp';
import Preadmission from '../../../../public/services/pre-admission.webp'
import VisaProof from '../../../../public/services/visa-proof.webp'
import ChooseLoan from './ChooseLoan';

const cardData = [
  {
    title: 'No Hidden Charges',
    imageSrc: Hidden,
    description: 'Full transparency on fees, interest rates, and loan terms.'
  },
  {
    title: 'Pre-Admission Loans',
    imageSrc: Preadmission,
    description: 'Need a loan before getting an admission letter? We will get you the best deals.'
  },
  {
    title: 'Visa Proof of Funds',
    imageSrc: VisaProof,
    description: 'Use your education loan sanction letter as proof of funds for visa applications.'
  }
];

const SpecialBenefits = () => {
  return (
    <div>
      <ChooseLoan
        heading="Special"
        highlight="Benefits"
        paragraph=""
        cardData={cardData}
      />
    </div>
  );
};

export default SpecialBenefits;

