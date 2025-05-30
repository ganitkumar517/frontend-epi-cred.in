import FaqAccordion from '../../services/common/FaqServices';

const faqIcici = [
    {
        question: "What is ICICI Bank education loan processing fee?",
        answer:
            "The processing fee for an ICICI Bank education loan is 2% of the loan amount. This fee is a one-time, non-refundable charge.",
    },
    {
        question: "How long does it take to get a loan from ICICI?",
        answer:
            "You can expect loan approval within 7–10 working days. Ensure all documents are correctly submitted to avoid delays.",
    },
    {
        question: "Is the loan disbursed in the borrower’s account or the institution’s account?",
        answer:
            "The education loan is usually disbursed directly to the university/institution. This ensures timely payment of your tuition and other academic fees. Any additional expenses like travel or living costs may be disbursed to your account.",
    },
    {
        question: "Does ICICI offer education loans without collateral?",
        answer:
            "Yes, ICICI provides collateral-free loans up to a certain limit. This depends on your academic profile, co-applicant income, and course/institute. Collateral is required for higher amounts or moderate-risk profiles.",
    },
    {
        question: "Can I prepay my ICICI Education loan?",
        answer:
            "Yes, prepayment is allowed anytime during the loan tenure. There are no prepayment charges if you're on a floating interest rate. This can help reduce your overall interest burden.",
    },
    {
        question: "What do students benefit from choosing ICICI for their education loan?",
        answer:
            "You get quick loan approvals, flexible repayment, and competitive interest rates. ICICI also offers loans for both domestic and international education. Online tracking and digital services make the process student-friendly.",
    },
    {
        question: "What is the maximum amount of loan I can get from ICICI?",
        answer:
            "You can get up to ₹3 crore for overseas education. The final amount depends on your profile, institute, and repayment capacity. Higher amounts usually require collateral..",
    },
    {
        question: "Will I get any income tax benefit from taking a loan from ICICI Bank?",
        answer:
            'Yes, you can claim a tax deduction under Section 80E on the interest paid. Only the interest—not the principal—is eligible for this deduction.',
    },
];


const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqIcici} />
        </div>
    );
};

export default FaqPage;
