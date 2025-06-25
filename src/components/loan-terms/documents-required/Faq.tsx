import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Can I apply for an education loan before getting my admission confirmed?",
        answer:
            <><span className='font-bold'>Yes</span>, some banks offer pre-admission approval if you've cleared your entrance exams or have a provisional offer. But the money won't be disbursed until your admission is officially confirmed.</>,
    },
    {
        question: "Is collateral always needed?",
        answer:
            <><span className='font-bold'>No</span>, not always. For loans under ₹7.5 lakhs, many banks won't ask for any collateral. But once you go beyond that amount, they usually expect some kind of security, like property documents or a third-party guarantor.</>,
    },
    {
        question: "I don't have a PAN card. Can I still apply?",
        answer:
            "A PAN card is one of the key documents lenders ask for. If you don't have a PAN card, you can easily apply online.",
    },
    {
        question: "How long does it take to get the loan approved?",
        answer:
            "It depends on the bank and how complete your paperwork is. Some get it done in 3–5 working days, others might take a week or two. Just make sure your documents are in order that speeds things up a lot.",
    },
    {
        question: "What are the financial documents required for the educational loan?",
        answer: (
            <>
                Financial documents for the education loan are given below:{"\n\n"}
                <strong>For Salaried Individuals:</strong>{"\n"}
                • Latest salary slips (typically last 2-3 months){"\n"}
                • Form 16 for the past 2 years{"\n"}
                • Bank statements for the last 6 months{"\n\n"}
                <strong>For Self-Employed Individuals:</strong>{"\n"}
                • Income Tax Returns (ITR) for the past 2-3 years{"\n"}
                • Audited balance sheets and profit & loss accounts{"\n"}
                • Business proof (e.g., registration certificates){"\n\n"}
                <strong>Co-Applicant/Guarantor Documents:</strong>{"\n"}
                • KYC documents are similar to the applicant{"\n"}
                • Financial documents as per their employment status{"\n"}
                • Consent letter to act as co-applicant or guarantor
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
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
