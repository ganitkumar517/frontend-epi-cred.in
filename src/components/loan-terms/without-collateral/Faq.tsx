import FaqAccordion from '../../services/common/FaqServices';

const faqWithoutCollateral = [
    {
        question: "What is the requirement for an education loan without collateral ? ",
        answer:
            "Yes. You can get an education loan without collateral but ensure that you will fulfill the lender's eligibility criteria. To apply education loan without collateral, students must meet the following criteria:" +
            "→ Citizenship (if students belong to India, they should be citizens of India)  \n" +
            "→ An admission offers from a recognized university or institution abroad or a domestic institution.  \n" +
            "→ Co-applicant (Guardian/ Sponsor/ Parent) with a stable income and good credit history.  \n" +
            "→ In some MBA programs, it is required to have a minimum of 2 years of work experience."
    },
    {
        question: "What documents are required for an education loan without collateral? ",
        answer:
            "For an education loan without collateral requires a checklist of documents is required; here is the list of documents below:  " +
            "→ Admission letter from the foreign university  \n" +
            "→ Academic records (10th, 12th, graduation)  \n" +
            "→ Passport and visa copy    \n" +
            "→ Co-applicant’s income proof (salary slips, ITRs, Form 16)    \n" +
            "→ Co-applicant’s bank statements (last 6 months)    \n" +
            "→ Co-applicant’s bank statements (last 6 months)    \n" +
            "→ KYC documents for both the applicant and the co-applicant    \n" +
            "→ Statement of cost of study (from the university)  "

    },
    {
        question: "Is getting an education loan without collateral to study abroad tough? ",
        answer:
            "Taking a loan to study abroad or top university within a domestic institution is indeed a complex process. There are so many options, and you need to evaluate and understand so many terms and conditions. Also, you have to arrange all the required documents, and the list is very long. So overall, the process is very exhausting, but EpiCred helps students throughout the process by taking care of everything from eligibility to loan disbursement.   "
    },
    {
        question: "Are there any hidden charges by EpiCred?",
        answer:
            <><span className='font-bold'>No</span>. EpiCred services are free of charge. You don’t pay any processing or consulting fees.</>,
    },
    {
        question: "Is it difficult to get a non-collateral loan?",
        answer:
            <><span className='font-bold'>No</span>, if you meet the lender’s academic, financial, and institutional criteria. Using a platform like EpiCred improves your chances significantly.  </>,
    },
    {
        question: "Can I repay my education loan early after getting a job?  ",
        answer:
            <><span className='font-bold'>Yes</span>. Most banks/lenders provide you with this option to prepay or part-payment without any penalty. But always read the terms and conditions before acknowledging. </>,
    },

];





const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqWithoutCollateral} />
        </div>
    );
};

export default FaqPage;
