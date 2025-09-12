import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission into a university abroad. Can I get a loan without collateral?",
        "answer": "Yes, that is possible. You need a high amount when it comes to studying abroad. There are two types of first, public banks, but they ask for collateral for high amounts. But NBFCs, on the other hand, are flexible; they can fund 100% cost of study without any collateral, you just need to have a co-applicant."
    },
    {
        "question": "I'm still waiting for my admission letter. Can I start the loan process now?",
        "answer": "You can still get a conditional approval. There are many banks and NBFCs that start the process of an education loan even before the offer letter. The disbursement will happen after you get an unconditional letter from the university."
    },
    {
        "question": "What if my co-applicant has a low CIBIL score? Will I still get the loan?",
        "answer": "A low CIBIL score can affect loan approval, especially for unsecured loans. But some lenders are more flexible than others. You might need to either provide collateral or add another co-applicant with a stronger profile."
    },
    {
        "question": "Do I need to go to Mumbai or Delhi to get better loan offers? Or can I apply from Nagpur itself?",
        "answer": "You do not need to go anywhere. All major banks and NBFCs operate in Nagpur, and with EpiCred, the entire process can be handled online. We bring the best offers to you."
    },
    {
        "question": "Is it possible to get an education loan in Nagpur without even visiting a bank?",
        "answer": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We take care of the entire process so you can relax and wait for the disbursement."
    },
    {
        "question": "My father is self-employed. Can I still get a loan if we don't have fixed monthly income slips?",
        "answer": "Yes, you can still apply. Even if your father is self-employed and does not have a fixed salary, lenders will look at other documents like his ITR (last 2-3 years), business proof, and bank statements. As long as his income is steady and can support the loan, you should be fine. If you are confused about the paperwork, EpiCred can help you out at every step."
    },
    {
        "question": "Will the loan cover my visa and travel expenses too?",
        "answer": "If you are going abroad for your studies, lenders will cover your visa and travel expenses as well."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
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
