import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Do I need to submit property papers for the loan?",
        "answer": "You only need to submit property papers for a secured education loan, where property is pledged as collateral. For an unsecured education loan, no collateral is required."
    },
    {
        "question": "Which bank gives the fastest education loan approval in Kolkata?",
        "answer": "Non-Banking Financial Companies (NBFCs) like Avanse, Incred Finance, Auxilo, or Leap Finance offer faster approvals compared to public banks, which have more formal procedures. For a really quick sanction, EpiCred is mentioned as a helpful option."
    },
    {
        "question": "Can I get a loan without a co-applicant?",
        "answer": "Most Indian lenders require a co-applicant. However, a few lenders, such as Prodigy, offer education loans without a co-applicant and even without collateral, relying on the applicant's future earning potential. These types of loans are limited to specific countries."
    },
    {
        "question": "Do banks in Kolkata fund 100% of the course fee?",
        "answer": "Some NBFCs do provide 100% financing, covering tuition, travel, insurance, and living expenses, meaning you won't need to arrange money yourself. Public banks, however, typically do not offer 100% financing and usually require a margin money contribution of 10% to 15%."
    },
    {
        "question": "I live in Kolkata but my college is in Bangalore. Can I still get a loan here?",
        "answer": "Yes, it is possible to obtain an education loan in Kolkata even if your college is located in Bangalore. The lender might request some additional documents, but these are generally easy to arrange, and you should not face any difficulties."
    },
    {
        "question": "Is it possible to get an education loan in Kolkata without even visiting a bank?",
        "answer": "Yes, with the support of EpiCred, you can get your education loan approved without needing to visit a bank branch. EpiCred handles the entire process, and you only need to wait for the disbursement."
    },
    {
        "question": "I have received a conditional offer letter. Can I still apply for an education loan?",
        "answer": "Yes, you can. Many banks and NBFCs initiate the education loan pre-admission procedure based on a conditional offer letter. You can apply and submit all necessary documents, and the loan sanction will be finalized once you receive your unconditional offer letter."
    },
    {
        "question": "My college is not on the premier list. Will it affect my chances of getting an education loan?",
        "answer": "While lenders often offer some rebates on interest rates for top-tier (premier list) colleges, your college not being on this list does not drastically affect your chances of getting an education loan. Lenders consider your overall profile."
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
