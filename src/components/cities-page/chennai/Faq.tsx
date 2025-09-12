import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I live in Velachery, do I need to visit bank branches nearby or can I apply for an education loan online?",
        "answer": "It is not really necessary to visit the bank branch for your education loan. Most banks and NBFCs now have their online application processes. But in some cases, you may need to visit the branch for verification purposes. EpiCred mitigates this step and helps you get your education loan easily and without going to bank branch."
    },
    {
        "question": "Will banks in Chennai give me a loan without collateral if I'm going to study in the USA?",
        "answer": "There are many banks and NBFCs that can give you an education loan to study in the USA. Keep one thing in mind: you are not providing any collateral, which means your academic profile should be strong, and with that, you need to have a co-applicant whose credit history needs to be strong."
    },
    {
        "question": "My father is self-employed. Can I still get a loan if we don't have fixed monthly income slips?",
        "answer": "Yes, you can still apply. Even if your father is self-employed and does not have a fixed salary, lenders will look at other documents like his ITR (last 2-3 years), business proof, and bank statements. As long as his income is steady and can support the loan, you should be fine. If you are confused about the paperwork, EpiCred can help you out at every step."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
    },
    {
        "question": "I'm doing a UG course in Chennai but planning to go abroad for my Master's. Can I get a loan now, or should I wait?",
        "answer": "If you have already got an admit for your Master's course abroad, you can apply for a loan right away. In fact, applying early helps because you will get enough time to sort your finances, visa, and everything else. If you haven't got admission yet, wait till you receive your offer letter."
    },
    {
        "question": "My college is not on any 'premier list.' Will that affect my loan approval?",
        "answer": "That is not necessary. Colleges in the premier list do help in strengthening your case, but that does not mean that education loans for other colleges get rejected. Banks and NBFCs look overall profile, like your academic records, the course selected and the earning potential in the future."
    }
]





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
