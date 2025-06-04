import FaqAccordion from '../../services/common/FaqServices';

const faqIdfc = [
    {
        question: "What is the interest rate of an IDFC FIRST Bank education loan?",
        answer:
            "The interest rate starts from 9.5% per annum and varies based on your profile, course, and university classification. It's a floating rate linked to the repo rate.",
    },
    {
        question: "How long does it take to get a loan from IDFC FIRST Bank?",
        answer:
            "Loan approval usually takes a few hours to a few working days, depending on documentation and profile. The process is quick and mostly online.",
    },
    {
        question: "Is the loan disbursed in the borrower’s account or the institution’s account?",
        answer:
            "IDFC FIRST Bank usually disburses the loan directly to the educational institution, but living expenses and other components can be sent to your account. ",
    },
    {
        question: "Does IDFC FIRST Bank offer education loans without collateral?",
        answer:
            "Yes, you can get a collateral-free loan of up to ₹75 lakhs, based on your academic profile and the institution. This is ideal for students joining top-tier universities.",
    },
    {
        question: "Can I prepay my IDFC FIRST Bank Education loan?",
        answer:
            "Yes, you can prepay your education loan anytime without any extra charges. It’s a great way to save on interest in the long run.",
    },
    {
        question: "What benefit do students get from choosing IDFC FIRST Bank for their education loan?",
        answer:
            "Students benefit from fast processing, 100% financing, customized repayment, and a focus on academic merit over co-applicant income. Plus, there's doorstep service and tax savings under Section 80E.",
    },
    {
        question: "What is the maximum amount of loan I can get from IDFC FIRST Bank?",
        answer:
            "You can get up to ₹1.5 crore, especially for secured loans covering tuition, living, travel, and other study-related expenses."
    },
    {
        question: "Do I require a co-applicant for my student loan at IDFC FIRST Bank?",
        answer:
            'Yes, a co-applicant is mandatory, typically a parent or guardian. Their income and credit profile are part of the evaluation process.',
    },
];


const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqIdfc} />
        </div>
    );
};

export default FaqPage;
