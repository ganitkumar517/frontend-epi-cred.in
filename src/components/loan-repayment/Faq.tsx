import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "Can I adjust my loan repayment amount after calculating it?",
        answer:
            <><span className='font-bold'>Yes,</span> you can modify factors like loan tenure or interest rate before finalizing your repayment plan. You can also consider paying extra during your repayment to reduce the principal amount and interest.</>
    },
    {
        question: "How do moratorium periods affect my loan repayment?",
        answer:
            "Until the moratorium is over, you will not be giving EMIs every month. Interests may still be piling up, therefore raising your total repayment when you resume making EMIs during and after the moratorium.",
    },
    {
        question: "What happens if I miss an EMI payment on my education loan?",
        answer:
            "You may face penalties and a drop in your credit score. It’s important to set up reminders and pay on time.",
    },
    {
        question: "Can I prepay my education loan?",
        answer:
            <><span className='font-bold'>Yes,</span> absolutely, you can prepay your education loan because many lenders give this option.</>
    },
    {
        question: "What is the grace period for loan repayment?",
        answer:
            "The grace period is the time given after your course completion. During this time, you do not need to start repaying your loan. This period varies based on your lender and may last a few months.",
    },
    {
        question: "How do I calculate my student loan repayment?",
        answer:
            "To calculate your student loan repayment, you need to input details like loan amount, interest rate, loan tenure, course duration, and moratorium period. The calculator will provide a comprehensive breakdown of your EMI and repayment schedule.",
    },
    {
        question: "Do I pay student loan while studying?",
        answer:
            "You normally do not need to make any repayments while you’re studying. Repayment starts after you leave your course and earn over a certain amount a year.",
    },
    {
        question: "Is education loan directly paid to college?",
        answer:
            "The loan is usually directly paid to the college. Money is deposited to the institution account by banks or a Demand Draft is provided to be deposited by the student. This will ensure that the funds are utilized towards tuition and school expenses.",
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
