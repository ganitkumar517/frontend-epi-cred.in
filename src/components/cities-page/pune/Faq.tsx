import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission to a college in Canada from Pune. Can I get an education loan without property?",
        "answer": "Yes, you can. You do not need to pledge your property for an education loan every time. There are banks and NBFCs that will provide collateral-free education loans. In place of collateral, they will evaluate your academic records and your co-applicant's financials."
    },
    {
        "question": "Which banks in Pune give loans for studying in Germany?",
        "answer": "There are many. Banks like SBI, Bank of Baroda, and NBFCs like Avanse, HDFC Credila, and Auxilo provide loans for Germany. Please make sure your course and university are recognized because that helps with faster approval."
    },
    {
        "question": "Do I need to visit bank branches in Pune, or can I apply online?",
        "answer": "In most cases, you do not need to visit branches. Everything is online. But yes, for some public banks, you might need to visit the branch for document submission or verification. EpiCred can help you apply without running around."
    },
    {
        "question": "Will the loan cover my visa and travel expenses too?",
        "answer": "NIf you are going abroad for your studies, lenders will cover your visa and travel expenses as well."
    },
    {
        "question": "If my father is self-employed, can I still get a loan? We don’t have fixed monthly income slips.",
        "answer": "Yes, you can still apply. Even if your father is self-employed and doesn’t have a fixed monthly salary, lenders will check other documents like his ITR (last 2–3 years), business proof, and recent bank statements. As long as his income is steady and can support the loan, it should be fine. If you are unsure about the documents, EpiCred can guide you through everything."
    },
    {
        "question": "Is it better to take a loan from a bank or an NBFC in Pune?",
        "answer": "It depends. Banks have lower interest rates, but the process is a bit lengthy, and for a high amount, you may have to pledge something as collateral. On the other hand, NBFCs are more flexible, they provide higher amounts without any collateral. The catch is that they have slightly higher interest rates."
    },
    {
        "question": "What if I have already paid part of my tuition fees, and I want to apply for an education loan now?",
        "answer": "You can still apply. The loan amount can be adjusted accordingly. It’s better to apply as early as possible, but if you have already paid, you can still get an education loan for the remaining amount."
    },
    {
        "question": "Does CIBIL score matter for student loans?",
        "answer": "Your co-applicant's CIBIL score matters a lot if you are going for a collateral-free education loan. A CIBIL score of 720 or above will help increase your chances of getting a collateral-free education loan."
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
