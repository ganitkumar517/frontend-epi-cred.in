import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "What is the interest rate for Prodigy Finance education loan?",
        answer:
            "Prodigy Finance has two types of education loans. The first one is a no-co-signer loan, and the second one is a loan with a co-signer. For a no-cosigner loan, interest rates start from 9,.34%, and a co-signer one, interest rates start from 8.34%.",
    },
    {
        question: "What are the eligibility criteria to get Prodigy Finance education loan?",
        answer:
            "To be eligible for a Prodigy Finance education loan, you should have an offer letter, and the university should be on their list of supported universities.",
    },
    {
        question: "Do I need a collateral or co-signer to apply for Prodigy Finance education loan?",
        answer:
            "Prodigy Finance does not ask for any collateral for education loans. They offer loans in two categories, co-signer and no co-signer loans. So, you can choose any one of these.",
    },
    {
        question: "Who can be my co-signer?",
        answer:
            "A resident family member in India who is willing to co-sign the loan and become jointly responsible for loan repayment with you. For Prodigy Finance co-signer loan loan, your co-signer must be your spouse, sibling, or parent.",
    },
    {
        question: "Can I repay my Prodigy education loan early?",
        answer:
            "Yes, you may repay your loan early or in full at any time without incurring additional fees or penalties.",
    },
    {
        question: "What are the hidden charges of Prodigy Finance education loan?",
        answer:
            "Prodigy Finance has no hidden fees. The only charge on their loan is a one-time 5% admin fee, paid in advance and financed throughout the duration of the loan. They have no other hidden fees such as processing fees, insurance, FX fees, or taxes except this admin fee.",
    },
    {
        question: "How long does Prodigy Finance take to approve?",
        answer:
            "Prodigy Finance loan processing time is 7-14 working days. Through EpiCred, you can get your Prodigy Finance education loan process done within 5 to 7 working days.",
    },
    {
        question: "Is Prodigy Finance India based?",
        answer:
            "No, Prodigy Finance is not an Indian company. Prodigy Finance is a London, United Kingdom-based company that was established in 2007.",
    },
];





const FaqPage = () => {
    return (
        <div className="mt-16">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
