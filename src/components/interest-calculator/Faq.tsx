import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "What does the EpiCred Interest Calculator do?",
        answer: "It helps you figure out your monthly loan Interest payments based on your inputs.",
    },
    {
        question: "Can I use it for foreign loans too?",
        answer: <><span className='font-bold'>Yes,</span> just enter the INR value and terms.</>
    },
    {
        question: "Can I include moratorium or prepayments?",
        answer: <><span className='font-bold'>Absolutely</span>. It shows how those affect your total loan cost.</>
    },
    {
        question: "Do I need to track the principal-interest split?",
        answer: "It’s not necessary, but highly useful for planning prepayments.",
    },
    {
        question: "Can I use the EpiCred interest calculator for my personal loan interest?",
        answer: "Of course, you can even use this interest calculator tool to check your interest rate amount.",
    },
    {
        question: "Is the Interest calculator simple to use?",
        answer: <><span className='font-bold'>Yes,</span> you can easily use this on your phone, laptop, desktop, or tablet. It starts work just by giving inputs, and you will get the accurate output.</>
    },
    {
        question: "Is there any charge for using the EpiCred interest calculator?",
        answer: <><span className='font-bold'>No,</span> there are charges for using the EpiCred interest calculator.</>
    },
];



const FaqPage = () => {
    return (
        <div className="mt-16">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl  text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>

            <FaqAccordion data={faqDataEducationLoan} />
        </div>
    );
};

export default FaqPage;
