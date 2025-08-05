import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "Which banks offer 100% financing without any margin money for studying abroad?",
        answer:
            "Some NBFCs like HDFC Credila and Avanse offer 100% financing for select courses and universities. Public sector banks like SBI may still ask for a 10–15% margin unless the course or institution falls under their premium list.",
    },
    {
        question: "What is the difference between floating and fixed interest rates in education loans?",
        answer:
            "A floating interest rate fluctuates with market conditions and can go up or down during the loan tenure. A fixed rate remains the same throughout the repayment period. Most banks offer floating rates, but some NBFCs may offer a fixed rate for the first few years.",
    },
    {
        question: "Do all banks consider GRE/GMAT scores during loan sanctioning?",
        answer:
            "No, not all banks require your GRE or GMAT scores to sanction an education loan. However, there are some NBFCs that also evaluate your test scores and academic background. This can increase your chances of approval or getting lower interest rates..",
    },
    {
        question: "Can I apply for a loan if the co-applicant has a CIBIL issue or poor credit score?",
        answer:
            "Banks check the co-applicant’s credit history closely. If your parent/guardian has a low score, the loan may be rejected or require collateral. In such cases, you can either add another co-applicant or choose NBFCs that are more flexible with credit scores. ",
    },
    {
        question: "Are education loans sanctioned based on university ranking or location?",
        answer:
            "Yes. Many banks and NBFCs have a tiered list of institutions. If you are taking a loan to study at a top-ranked university the loan will be processed faster and even with a lower interest rate.",
    },
    {
        question: "What’s the benefit of a loan pre-approval before getting an admission offer?",
        answer:
            "Pre-approved loans can help you during the visa application process, especially for countries like the USA or Germany. Some lenders offer pre-approval based on your profile and test scores, which can be updated later once your admission is confirmed.",
    },
    {
        question: "How does disbursement work for international universities? Is the full loan sent at once?",
        answer:
            "Usually, banks credit semester-wise or yearly directly to the university. A part of it can also be credited to the living expenses in the student's forex account or prepaid card by some lenders. Always check with your lender in advance for the disbursement schedule.",
    },
];



const FaqPage = () => {
    return (
        <div className="mt-16">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl  text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>

            <FaqAccordion data={faqDataEducationLoan} />
        </div>
    );
};

export default FaqPage;
