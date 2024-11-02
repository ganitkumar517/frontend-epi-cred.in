import React from 'react';
import Support from '../../../../public/services/helpful-support.svg'
import SafeSecure from '../../../../public/services/safe-and-secure.svg'
import MonthlyFee from '../../../../public/services/zero-fees.svg';
import DebitCard from '../../../../public/services/debit-card.svg';
import WhyUsFeatures from '../common/WhyUsFeatures';

const cardData = [
    {
        id: 'panel1',
        title: 'No Monthly Fees',
        imageSrc: MonthlyFee,
        description: 'You don’t have to pay any fees each month.'
    },
    {
        id: 'panel2',
        title: 'Free Debit Card',
        imageSrc: DebitCard,
        description: 'You will get a debit card for free! It can be sent to your home in India or the UK.'
    },
    {
        id: 'panel3',
        title: 'Safe and Secure',
        imageSrc: SafeSecure,
        description: 'Your money will be safe in your account.'
    },
    {
        id: 'panel4',
        title: 'Helpful Support',
        imageSrc: Support,
        description: 'If you have any questions, friendly people are here to help you.'
    }
];

const OpenAccount = () => {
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

export default OpenAccount;

