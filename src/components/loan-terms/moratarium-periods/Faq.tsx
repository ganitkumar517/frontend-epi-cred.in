import FaqAccordion from '../../services/common/FaqServices';
import React from 'react';

const faqProdigy = [
    {
        question: "What exactly is the moratorium period?",
        answer:
            "It's a \"payment holiday\" during which you don't have to pay your monthly EMIs—typically covering your study duration plus 6–12 months afterward. Interest still accrues, but you can focus on finishing your course and finding a job first.",
    },
    {
        question: "Do I have to pay anything during the moratorium? ",
        answer: (
            <>
                That depends on your lender. There are two types of moratorium periods:
                {"\n\n"}
                <strong>Full moratorium</strong>: No payments at all (interest still builds up)
                {"\n"}
                <strong>Partial moratorium</strong>: You pay only the simple interest each month, keeping the principal untouched
            </>
        ),
    },
    {
        question: "How long will my moratorium last?",
        answer: (
            <>
                <strong>Public sector banks</strong> usually offer your course length + 6 months.
                {"\n"}
                <strong>Private sector banks</strong> & NBFCs often extend it to course length + 12 months.
            </>
        ),
    },
    {
        question: "Will skipping EMIs hurt my credit score?",
        answer:
            <><span className='font-bold'>No</span>, because EMIs aren't due during the moratorium, it doesn't count as a missed payment and won't affect your credit history.</>,
    },
    {
        question: "What happens to all that interest I didn't pay? ",
        answer:
            "Unpaid interest is added to your principal once the moratorium ends, which can make future EMIs a bit higher—unless you choose to pay interest-only installments during the break. ",
    },
    {
        question: "Can I extend my moratorium if I'm still not placed? ",
        answer:
            "Some lenders may grant an extra grace period or let you continue interest-only payments if you genuinely need more time. It's best to check your bank's policy. ",
    },
    {
        question: "Are there any subsidies available?",
        answer:
            <>Yes—under the Government's Central Sector Interest Subsidy (CSIS), eligible students pay zero interest during the moratorium.</>,
    },
];

const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
