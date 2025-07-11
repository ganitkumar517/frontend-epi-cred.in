import FaqAccordion from '../../../services/common/FaqServices';
import React from 'react';


const faqFrance = [
    {
        question: 'What are some practical ways to manage living costs in the UK?',
        answer: (
            <> Most students spend between NZD 1,300–2,400/month, depending on their city, lifestyle, and housing.</>
        ),
    },
    {
        question: 'Can I work while studying in New Zealand?',
        answer: (
            <>Yes, students can work up to 20 hours/week during the time the semester is in session and full-time during breaks.</>
        ),
    },
    {
        question: 'Can education loans cover the visa and travel costs too?',
        answer: (
            <>Yes, most lenders include visa fees, flights, and insurance in the overall loan amount..</>
        ),
    },
    {
        question: 'Which is the best option to minimize expenses, cooking at home or eating out?',
        answer: (
            <>Cooking at home is a cheaper option compared to eating out. To minimize the expense, you can make your own food.</>
        ),
    },
    {
        question: 'How to manage the cost of living in New Zealand?',
        answer: (
            <>
                Plan your budget wisely, don't spend too much, apply for part-time jobs to get more funds for studies, and the cost of living.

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
            <FaqAccordion data={faqFrance} />
        </div>
    );
};

export default FaqPage;