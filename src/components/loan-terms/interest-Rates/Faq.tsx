import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Are interest rates higher for loans to study abroad?",
        answer:
            <><span className='font-bold'>Yes</span>, education loans for studying abroad often come with slightly higher interest rates than domestic loans, especially if unsecured. However, rates also depend on your academic profile and co-applicant's financials.</>,
    },
    {
        question: "Which bank is best for a student loan?",
        answer:
            "There are many lenders, and all have different schemes and terms. The best one depends on your needs. SBI education loans, Bank of Baroda Education Loans and IDFC First Bank education loans are some of the popular options in India.",
    },
    {
        question: "Do NBFCs charge higher interest rates than banks?",
        answer:
            "NBFCs may offer quicker processing and flexible eligibility but generally charge slightly higher interest rates compared to public or private sector banks. However, they’re often a good option for non-traditional profiles.",
    },
    {
        question: "What if I’m not eligible for a bank loan?",
        answer:
            "If a bank rejects your education loan application due to reasons like income, credit history or university concerns, the best option is NBFCS. NBFCs will charge slightly higher interest rates but they are more flexible in terms of eligibility.",
    },
    {
        question: "Are there any hidden charges apart from the interest rate?",
        answer:
            "Apart from the interest rate, you may be charged processing fees, insurance premiums, or forex markup (for abroad loans). We keep full transparency and help you avoid unnecessary hidden costs.",
    },
    {
        question: "Can I get a 30 lakh education loan?",
        answer:
            "Actually, one can take an education loan of ₹30 lakh, particularly for abroad studies. While some institutions might have a lower limit for domestic education, generally between ₹10 to ₹15 lakh, the loans for further studies abroad can be as high as ₹30 lakh.",
    },
    {
        question: "Is SBI good for education loans?",
        answer:
            "In fact, the State Bank of India (SBI) is a very trusted and popular choice for education loans in India, especially for students studying abroad. The bank offers competitive interest rates, generous repayment terms, and up to ₹1.5 crore financing under its SBI Global Ed-Vantage Scheme.",
    },
    {
        question: "When to repay an education loan?",
        answer:
            "The repayment of study loans typically begins after a moratorium period, typically the duration of the course and another 6 months to 1 year. In this moratorium period, the amount borrowed does not have to be repaid, although interest might be charged, subject to the lender's policies. Repayment thereafter is made through Equated Monthly Installments (EMIs).",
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
