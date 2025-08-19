import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Is it possible to get an education loan in Delhi without even visiting a bank?",
        "answer": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We will do all the work for you, and you just need to wait for the disbursement."
    },
    {
        "question": "Is it easier to get an education loan in Delhi if I study at Delhi University or IIT-Delhi?",
        "answer": "Indeed, these are reputable institutions, and this will increase your education loan eligibility. Many NBFCs and banks keep these institutions in their low-risk list which means you can also get education loans at lower interest rates."
    },
    {
        "question": "What average amount can I get if I apply from Delhi for an education loan?",
        "answer": "It usually ranges from INR 15 lakhs to 75 lakhs, depending on the course, country, and university. With EpiCred, students from Delhi have secured loans even above INR1 crore for top global institutions with the right documentation and collateral."
    },
    {
        "question": "Can I get an education loan without any collateral in Delhi?",
        "answer": "It is possible to get an education loan without collateral in Delhi. These are unsecured loans, and someone needs to be your co-applicant here."
    },
    {
        "question": "What if my co-applicant is self-employed or retired? Will I still get a loan?",
        "answer": "Yes, but the chances depend on their income stability and financial documents like ITRs. If the income is insufficient, you may need to add another co-applicant or provide collateral. EpiCred helps evaluate such cases and suggest alternatives."
    },
    {
        "question": "What if my admission letter is conditional? Can I still apply for a loan?",
        "answer": "You can start the loan process with a conditional offer. Final sanction happens after you submit the unconditional offer or final admission letter. EpiCred helps track this and ensures timely document updates to the lender."
    },
    {
        "question": "Can EpiCred help if I already have a loan offer from a bank?",
        "answer": "Even if you already have an offer, EpiCred can help you compare it with other lenders. In some cases, you may get better interest rates or benefits you were not aware of."
    },
    {
        "question": "Do education loans in Delhi cover visa, travel, and living expenses for abroad studies?",
        "answer": "Yes, most education loans meant for studying abroad include not just tuition fees but also visa application fees, airfare, living expenses, insurance, and even exam charges. The exact coverage depends on the lender and your total cost of attendance, which must be documented with official estimates from the university or college."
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
