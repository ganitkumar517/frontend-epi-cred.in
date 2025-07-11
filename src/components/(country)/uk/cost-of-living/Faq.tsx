import FaqAccordion from '../../../services/common/FaqServices';
import React from 'react';


const faqUK = [
    {
        question: 'What are some practical ways to manage living costs in the UK?',
        answer: (
            <>
                Here are tips to manage the cost of living in UK effectively:
                <ul className="list-disc ml-6 mt-2">
                    <li>You must choose budget-friendly cities for the affordable cost of living in the UK. Metro cities are more expensive compared to other cities.</li>
                    <li>Use used books, stationery, and second-hand furniture if needed, and always check for special student deals and discounts, and save for a surprise financial burden.</li>
                    <li>Use public transport and student discount cards.</li>
                    <li>Shop at local markets and cook meals.</li>
                </ul>
            </>
        ),
    },
    {
        question: 'Is health insurance mandatory for international students? ',
        answer: (
            <>Yes, through the NHS Surcharge (£470/year) during your visa application.</>
        ),
    },
    {
        question: 'Can education loans cover accommodation and food? ',
        answer: (
            <>Yes, many Indian lenders cover living expenses in addition to tuition fees. </>
        ),
    },
    {
        question: 'What is the transport option available for international students? ',
        answer: (
            <>
                The Transportation options for international students in UK are:
                <ul className="ml-6 mt-2 list-none">
                    <li>Public transport is generally cheaper and more affordable.</li>
                    <li>Own vehicle, either car or bike, is an option but may increase the cost of living due to fuel, maintenance, insurance, etc.</li>
                </ul>
            </>
        ),
    },
    {
        question: 'What are the hidden costs students often forget?',
        answer: (
            <>
                Flight tickets, winter clothing, NHS surcharge, and initial setup (utensils, bedding).

            </>
        ),
    },
];

const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqUK} />
        </div>
    );
};

export default FaqPage;

