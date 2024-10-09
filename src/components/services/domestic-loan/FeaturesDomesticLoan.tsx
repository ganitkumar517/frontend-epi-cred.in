import React from 'react';
import Choose from '../common/Choose';
import Simplified from '../../../../public/services/simplified.svg'
import Flexible from '../../../../public/services/flexible.svg';
import Moratorium from '../../../../public/services/moratorium.svg';
import Unsecured from '../../../../public/services/unsecured.svg';


const cardData = [
  {
    title: 'Flexible Loan Amounts',
    imageSrc: Simplified,
    description: 'Borrow up to INR X lakhs based on your course and lender’s offerings.'
  },
  {
    title: 'Customizable Repayment Plans',
    imageSrc: Flexible,
    description: 'Choose repayment tenures that suit your financial situation, ranging from X to X years.'
  },
  {
    title: 'No Collateral Required',
    imageSrc: Unsecured,
    description: 'Take advantage of unsecured loan options without the need for collateral, making financing accessible to all.'
  },
  {
    title: 'Moratorium Period',
    imageSrc: Moratorium,
    description: 'Enjoy a grace period before repayments begin, giving you time to focus on your studies.'
  }
];

const FeaturesDomesticLoan = () => {
  return (
    <div>
      <Choose 
        heading="Features of Our " 
        highlight="Domestic Education Loans"
        paragraph=""
        cardData={cardData} 
      />
    </div>
  );
};

export default FeaturesDomesticLoan;

