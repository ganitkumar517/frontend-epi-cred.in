import FaqAccordion from '../../../services/common/FaqServices';
import React from 'react';


const faqAustralia = [
    {
        question: 'Is Ireland more expensive than other EU countries?',
        answer: (
            <>
                It can be slightly higher, especially in Dublin, but the quality of education and safety make it worthwhile.
            </>
        ),
    },
    {
        question: 'What are the tips to manage the cost of living in Ireland?',
        answer: (
            <>
                Here are some tips to manage the cost of living in Ireland, you can follow:
                <ul className="list-disc ml-6 mt-2">
                    <li>Plan monthly budget and spend according to the budget.</li>
                    <li>Buy second-hand furniture and winter clothes</li>
                    <li>Use student ID for local discounts</li>
                    <li>Share housing to split rent and utility bills.</li>
                    <li>Track expenses using free budgeting apps.</li>
                </ul>
            </>
        ),
    },
    {
        question: 'What if I don’t have funds for the entire cost of living? ',
        answer: (
            <>
                You can apply for an education loan that includes both tuition and living expenses.
            </>
        ),
    },
    {
        question: 'Do I need to pay the full year’s rent upfront?',
        answer: (
            <>
                Not usually. Most landlords ask for 1-2 months’ security deposit.   </>
        ),
    },
    {
        question: 'Can I use my education loan for non-tuition costs?',
        answer: (
            <>
                Yes, if structured correctly, loans can include living expenses.  </>
        ),
    },
    {
        question: 'Can education loans cover the visa and travel costs too?',
        answer: (
            <>
                Yes, most lenders include visa fees, flights, and insurance in the overall loan amount.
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
            <FaqAccordion data={faqAustralia} />
        </div>
    );
};

export default FaqPage;
