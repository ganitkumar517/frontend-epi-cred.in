import React from 'react';
import Choose from '../common/Choose';
import Approval from '../../../../public/country-page/submit.png';
import Hassle from '../../../../public/country-page/connect.png';
import Offers from '../../../../public/country-page/help.png';
import Quick from '../../../../public/country-page/best.png';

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
    title: 'Get Help For Documents',
    imageSrc: Offers,
    description: 'No more confusion, we’ll help you prepare and organize all necessary documents for your application, including co-applicant and collateral details(if needed).'
  },
  {
    title: 'Best Loan Offer',
    imageSrc: Quick,
    description: 'We are partnered with top banks and NBFCs, we’ll match you with multiple loan options with lower interest rates, relaxed terms, and faster processing.'
  }
];

const ApplyEducationLoan = () => {
  return (
    <div>
      <Choose 
        heading="How To Apply For An  " 
        highlight="Education Loan?"
        paragraph="The process for applying for an education loan is quite lengthy, specifically if it is through private sector banks. If you want to make sure that your loan application does not get rejected, fill in all the documents accurately. A single mistake can lead to rejection, and this will waste your time. Here is the normal process for applying to an education loan: "
        cardData={cardData} 
      />
    </div>
  );
};

export default ApplyEducationLoan;

