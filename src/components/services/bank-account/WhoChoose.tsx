import React from 'react';
import Zero from '../../../../public/services/zero-fees.svg';
import DebitCard from '../../../../public/services/debit-card.svg'
import SafeSecure from '../../../../public/services/safe-and-secure.svg'
import Customer from '../../../../public/services/customer-satisfaction.svg';
import StrongReputation from '../../../../public/services/strong-reputation.svg'
import Tailored from '../../../../public/services/tailored-services.svg'
import EasyAccount from '../../../../public/services/easy-opening.svg'
import OnlineBooking from '../../../../public/services/online-banking-time.svg'
import FinancialProduct from '../../../../public/services/financial-products.svg'
import Global from '../../../../public/services/global-presence.svg'

import ChooseLoan from '../abroad-loan/ChooseLoan';

const cardData = [
    {
        title: 'Strong Reputation',
        imageSrc: StrongReputation,
        description: 'ICICI Bank is one of India’s largest private sector banks with a solid reputation for reliability and trustworthiness.'
    },
    {
        title: 'Tailored Services',
        imageSrc: Tailored,
        description: 'ICICI offers specialized accounts, like the Home Vantage Current Account, designed specifically for international students.'
    },
    {
        title: 'Easy Account Opening',
        imageSrc: EasyAccount,
        description: 'You can open your account online from India, making it convenient and hassle-free. You won’t need to visit a branch!'
    },
    {
        title: 'No Monthly Fees',
        imageSrc: Zero,
        description: 'The HomeVantage account has no monthly maintenance fees, allowing you to save more money for your studies and living expenses.'
    },
    {
        title: 'Free Debit Card',
        imageSrc: DebitCard,
        description: 'You receive a free VISA debit card that can be used internationally, making transactions simple and straightforward.'
    },
    {
        title: '24/7 Online Banking',
        imageSrc: OnlineBooking,
        description: 'ICICI provides robust online and mobile banking services, allowing you to manage your account anytime, anywhere.'
    },
    {
        title: 'Customer Support',
        imageSrc: Customer,
        description: 'ICICI Bank has a dedicated support team to assist you with any queries or issues, ensuring you have a smooth banking experience.'
    },
    {
        title: 'Safe and Secure',
        imageSrc: SafeSecure,
        description: 'The bank employs advanced security measures to protect your money and personal information, giving you peace of mind.'
    },
    {
        title: 'Financial Products',
        imageSrc: FinancialProduct,
        description: 'As a customer, you can access a variety of financial products, including loans, credit cards, and investment options.'
    },
    {
        title: 'Global Presence',
        imageSrc: Global,
        description: 'With branches in multiple countries, ICICI Bank understands the needs of international customers and provides services that ease your transition.'
    }
];

const WhoChoose = () => {
    return (
        <div>
            <ChooseLoan
                heading="Why Choose "
                highlight="ICICI Bank UK?"
                paragraph="Tailored Banking Solutions for Indian Students in the UK"
                cardData={cardData}
            />
        </div>
    );
};

export default WhoChoose;

