import FaqAccordion from '../../services/common/FaqServices';

const faqCredila = [
    {
        question: "What is the interest rate for Credila education loan?",
        answer:
            "The interest rate for Credila education loan starts from 10.25% and it can go upwards. The exact interest rate will depend on multiple factors like the type of loan you are choosing, how much loan you want, what your academic performance is, etc.",
    },
    {
        question: "Can I get 20 lakhs education loan without collateral from Credila?",
        answer:
            "Yes, you can get 20 lakhs as an education loan from Credila and that too without collateral. Credila gives collateral free loans up to 45 lakhs. However, you will need to have someone as your co-applicant.",
    },
    {
        question: "What are the hidden charges of Credila education loan?",
        answer:
            "Credila does not have any hidden charges and keeps the process transparent. They only charge a processing fee that can be between 1 to 1.25%.",
    },
    {
        question: "What is Credila Loan Eligibility Criteria?",
        answer:
            "To be eligible for Credila education loan, you just need to meet some basic requirements like you should be a citizen of India and your age should be between 18 to 35 years.",
    },
    {
        question: "Can I pay an Credila loan early?",
        answer:
            "Credila does not apply any prepayment and/or foreclosure charges on an education loan availed.",
    },
    {
        question: "How long does Credila take to approve?",
        answer:
            "Credila loan processing time is 7-14 working days. Through EpiCred, you can get your Credila education loan process done within 5 to 7 working days.",
    },
    {
        question: "Is Credila approved by RBI?",
        answer:
            "Yes, Credila is approved by the Reserve Bank of India (RBI) to operate as a Non-Banking Financial Company (NBFC).",
    },
    {
        question: "Are Credila and HDFC Credila the same?",
        answer:
            'No, "Credila" and "HDFC Credila" are different but are used because Credila Financial Services Limited was earlier HDFC Credila Financial Services Limited. HDFC Bank has divested its interest in Credila, and now Credila is an independent company, but it still provides education loans.',
    },
];


const FaqPage = () => {
    return (
        <div className="mt-16">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqCredila} />
        </div>
    );
};

export default FaqPage;
