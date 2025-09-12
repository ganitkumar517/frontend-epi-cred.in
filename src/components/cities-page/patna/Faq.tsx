import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Can I get a 100% loan for my education?",
        "answer": "Yes, it is possible. Many Non-Banking Financial Companies (NBFCs) in Patna provide 100% financing, covering tuition, living, and travel expenses. However, traditional banks typically provide around 80-90% financing, with the remaining portion being margin money."
    },
    {
        "question": "Do I need to visit bank branches in Patna, or can I apply online?",
        "answer": "Most processes can be done online. However, in some cases, a branch visit might be necessary. The text mentions \"EpiCred\" as a service that can help minimize efforts and disburse education loans quickly without a branch visit."
    },
    {
        "question": "Do lenders in Patna require local address proof for education loan processing?",
        "answer": "Some lenders may request local or current residence proof when applying through a branch in Patna. For local residents, an Aadhaar card or utility bills are usually sufficient. Non-residents are also eligible but may be asked to submit additional documents."
    },
    {
        "question": "Which bank gives the lowest interest rate on education loans in Patna?",
        "answer": "Public sector banks, such as SBI and Bank of Baroda, generally offer lower interest rates. NBFCs might charge slightly higher rates but provide more flexibility."
    },
    {
        "question": "Will I get 100% loan coverage or do I have to arrange some money on my own?",
        "answer": "This depends on the lender. Public or private banks typically require borrowers to arrange 10-15% of the loan amount themselves, especially for high loan amounts. Conversely, there's a high chance of getting 100% coverage if the education loan is taken from an NBFC."
    },
    {
        "question": "Do I need to offer property or land to get the loan?",
        "answer": "Property or land is required if applying for a secured education loan. This collateral serves as a backup for the lender in case the borrower is unable to repay the loan due to unforeseen circumstances."
    },
    {
        "question": "My visa is not yet approved. Can I still apply for an education loan for abroad?",
        "answer": "Yes, it is perfectly acceptable to apply for a loan before visa approval. Many students do this. Some lenders even provide a loan sanction letter in advance, which can be beneficial during the visa application process."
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
