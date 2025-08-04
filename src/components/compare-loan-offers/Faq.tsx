import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "Can I get an education loan without collateral?",
        answer:
            <><span className='font-bold'>Yes,</span> it is possible to get an education loan without collateral. There are many NBFCs that will help in this and have many flexible offers.</>
    },
    {
        question: "Are NBFCs safe for education loans?",
        answer:
            <><span className='font-bold'>Yes,</span> many NBFCs specialize in education loans and offer faster processing. However, they may have slightly higher interest rates. Compare before deciding.</>
    },
    {
        question: "Will using a comparison tool affect my credit score?",
        answer:
            <><span className='font-bold'>No.</span> Our tool uses soft eligibility checks that do not impact your CIBIL score.</>
    },
    {
        question: "What is the ideal time to apply for an education loan?",
        answer:
            "You should apply as early as you receive your letter of admission. Early applications give you enough time to compare offers, complete forms, and have funds disbursed before deadlines like visa interviews or fee payment.",
    },
    {
        question: "Can I compare both banks and NBFCs using your tool?",
        answer:
            "Absolutely! Our comparison tool includes offers from leading public banks, private banks, and NBFCs, letting you view interest rates, terms, and eligibility in one place.",
    },
    {
        question: "How long does it take to get an education loan approved? ",
        answer:
            "Approval time depends on the lender you have chosen. Typically, it takes around 15 days. But if you take help from EpiCred, we can get you best offer within 5 days.",
    },
    {
        question: "Can I switch lenders after taking a loan?",
        answer:
            <><span className='font-bold'>Yes,</span> refinancing or balance transfer is possible with some lenders if you find a better offer later. However, check for prepayment penalties or processing charges before switching.</>
    },
    {
        question: "Is the comparison tool free to use?",
        answer:
            <><span className='font-bold'>Yes,</span> it’s completely free. You can compare multiple loan options, explore lender benefits, and even apply, all without paying a single rupee.",</>
    },
    {
        question: "Do I need to upload documents to use the tool?",
        answer:
            <><span className='font-bold'>No,</span> you do not need to upload any kind of documents to compare loan offers in this tool. However, when you proceed to apply, we’ll guide you through the secure document submission process.",</>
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
