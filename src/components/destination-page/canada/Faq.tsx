import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "How much money will I need to study in Canada?",
        answer:
            "To study in Canada, you will have to consider many expenses. If you include tuition fees, living expenses, and other expenses, you will have to spend around 4200000 lakh in a year.",
    },
    {
        question: "Who can be eligible for an education loan in Canada?",
        answer:
            "Some common eligibility criteria to get a loan for studying in Canada are that you need to be an Indian citizen and your age should be at least 18 years. In addition to that, you should have an offer letter from a recognized university or college.",
    },
    {
        question: "Can I apply for an education loan without collateral?",
        answer:
            <><span className='font-semibold'>Yes,</span> of course, you can apply for education loan, even if you have no collateral to provide. Many NBFCs and banks provide it, and if you are facing any difficulty in finding collateral free loan at a reasonable interest rate, ask EpiCred for help.</>,
    },
    {
        question: "Which bank is best for education loans for Canada from India?",
        answer:
            "See, there are a lot of banks that will fund your studies. The most popular are SBI, HDFC and Axis bank. They all offer education loans according to your needs.",
    },
    {
        question: "How much loan amount can I get to study in Canada?",
        answer:
            "This completely depends on your profile and the university you are going to. If you have a good academic background with exceptional work experience, you can get a loan of around 2 Cr.",
    },
    {
        question: "How long does it take to get an education loan approved?",
        answer:
            "If you are applying for a collateral loan from banks, it will take time to get approved because they do extensive documentation checks. On the other hand, if we talk about NBFCs, they take lesser time, around 6 to 7 days. They are more flexible as well.",
    },
    {
        question: "What is the repayment period for an education loan?",
        answer:
            "This depends upon the form where you have taken your loan. If you take it from a bank, they usually will give you around 15 years to repay it. On the other hand, NBFCS usually gives 12 to 13 years. So, before taking a loan make sure that you read all the terms carefully. ",
    },
    {
        question: "Can I get a loan if I have a low CIBIL score?",
        answer:
            <><span className='font-semibold'>Yes,</span> but it will be difficult to get. If you have enough assets to give as collateral, in that case, it will be easy. Even some NBFCs will give you a loan without a CIBIL score, but you will need to have a strong academic background.</>,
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
