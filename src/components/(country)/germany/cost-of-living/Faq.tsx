import FaqAccordion from '../../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "What’s the minimum monthly expense for a student in Germany?",
        answer:
            <> Around <span className='font-semibold'>€850</span>, if you stay in student housing and cook at home.</>,
    },
    {
        question: "Do education loans cover rent and groceries?",
        answer:
            <><span className='font-semibold'>Yes!</span>  most loans include living expenses under the total sanctioned amount.</>,
    },
    {
        question: "Is Munich more expensive than Berlin?",
        answer:
            <><span className='font-semibold'>Yes!</span> Munich is among the most expensive German cities for students.</>,
    },
    {
        question: "What is a blocked account, and can I fund it through a loan?",
        answer:
            <> It’s mandatory financial proof (~€11,208/year) and <span className='font-semibold'>Yes</span>, many lenders provide for this in the loan.</>,
    },
    {
        question: "What is the best transportation option for students in Germany?",
        answer:
            "The university semester ticket is the best and most affordable option—it offers unlimited public transport and is often included in student fees.",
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
