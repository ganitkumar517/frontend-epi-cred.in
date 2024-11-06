import React from 'react';
import Apply from '../../../../public/services/apply-and-transfer.svg'
import Noc from '../../../../public/services/noc-certificate.svg'
import Research from '../../../../public/services/research-and-compare.svg';
import CheckEligibility from '../../../../public/services/check-eligibility.svg';
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
    {
        id: 'panel1',
        title: 'Research and Compare',
        imageSrc: Research,
        description: 'First, look at different banks and compare their offers. Check important things like interest rates and repayment schedules. This will help you find the best deal.'
    },
    {
        id: 'panel2',
        title: 'Check Eligibility',
        imageSrc: CheckEligibility,
        description: 'Make sure you meet the new bank’s requirements to transfer your loan. Each bank has its own rules, so it’s important to check.'
    },
    {
        id: 'panel3',
        title: 'Obtain NOC',
        imageSrc: Noc,
        description: 'You need a No Objection Certificate (NOC) from your current bank. This document states that they have no problem with you transferring your loan to another bank.'
    },
    {
        id: 'panel4',
        title: 'Apply for Transfer',
        imageSrc: Apply,
        description: 'Now, you can apply to the new bank. After you complete the paperwork, the new bank will pay off your old loan. Your loan will then be managed by the new bank, and you can enjoy the benefits they offer.'
    }
];

export default function HowTransfer() {
    return (
        <div>
            <WhyUsFeatures
                heading="Open Your ICICI Bank UK Account!  "
                highlight="UK Account!"
                paragraph="ICICI Bank UK has a special account called the Home Vantage Current Account just for students. Here are some amazing features:"
                cardData={cardData}
            />
        </div>
    );
};


