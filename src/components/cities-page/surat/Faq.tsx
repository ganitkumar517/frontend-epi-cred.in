import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I live in Adajan and got into a college in Pune. Can I get an education loan from a Surat branch?",
        "answer": "Yes, you can get an education loan from a Surat branch even if your admission is in a college in Pune, provided all documents are in order."
    },
    {
        "question": "Do banks in Surat offer education loans without collateral for studying abroad?",
        "answer": "Many banks and NBFCs in Surat offer collateral-free education loans. Public banks may have limits, while NBFCs and some private banks can offer 100% financing without collateral, depending on a strong academic profile and co-applicant's CIBIL score."
    },
    {
        "question": "I got admission to a college in Canada. Can I include GIC and visa fees in my loan?",
        "answer": "Yes, most education loans for abroad studies from Surat cover GIC, visa fees, and even airfare. Make sure to include these in your cost estimate."
    },
    {
        "question": "I need the loan quickly. Which lenders in Surat process education loans the fastest?",
        "answer": "NBFCs like InCred Finance, Auxilo, Avanse, and Prodigy Finance process loans faster than public sector banks. EpiCred can help expedite the process for you."
    },
    {
        "question": "Can I apply for a loan before receiving an admit letter?",
        "answer": "Yes, some lenders allow you to start the application process before receiving an admission letter. Disbursement happens upon submission of an unconditional offer letter."
    },
    {
        "question": "My college is not on any 'premier list.' Will that affect my loan approval?",
        "answer": "While premier list colleges can strengthen your case, not being on such a list does not mean rejection. Banks and NBFCs consider your overall profile, academic records, chosen course, and future earning potential."
    },
    {
        "question": "Which banks in Surat offer the lowest interest rates for education loans?",
        "answer": "Public sector banks like SBI and Bank of Baroda generally offer lower interest rates and special offers for select institutions. NBFCs like Credila or Avanse might offer better deals based on your profile. It's best to compare options."
    },
    {
        "question": "Which is better for me, a government bank or an NBFC?",
        "answer": "Government banks offer lower interest rates but have lengthy, document-heavy processes and often require collateral for higher amounts. NBFCs are more flexible, offer higher amounts without collateral, and involve less paperwork. Choose based on whether you prioritize saving on interest (government banks) or less paperwork/higher unsecured amounts (NBFCs)."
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
