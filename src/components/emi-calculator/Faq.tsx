import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan =
    [
        {
            question: "What does the Education Loan EMI Calculator do?",
            answer: "It helps you figure out how much you'll need to pay every month toward your education loan. By entering the loan amount, interest rate, and repayment period, you get your EMI instantly. It also gives a full repayment schedule with interest and principal break-up."
        },
        {
            question: "How do I calculate my education loan EMI using EpiCred's calculator?",
            answer: "Enter your loan amount, interest rate, and loan tenure in the calculator. You can also add moratorium period, disbursement details, and prepayments. Click calculate—it shows your EMI, total interest, and complete schedule."
        },
        {
            question: "Can I calculate my EMI manually, or should I use the calculator?",
            answer: "You can do it manually using a formula, but it's complex and easy to mess up. EpiCred's calculator gives fast, accurate, and detailed results. It's much easier and saves you time."
        },
        {
            question: "What makes the EpiCred EMI calculator different from regular EMI calculators?",
            answer: "Regular calculators only give a basic EMI amount. EpiCred's tool also handles moratoriums, partial payments, and custom disbursals. It gives a real-world view of your actual loan repayment."
        },
        {
            question: "Do I need to track the interest and principal split every month?",
            answer: "It's not mandatory, but it's smart to do so. It shows how much of your EMI goes toward interest vs. balance. This helps if you plan to prepay and want to save on interest."
        },
        {
            question: "Can the calculator show my revised EMI if I make a part prepayment?",
            answer: <><span className='font-bold'>Yes,</span> just add your prepayment details—how much and when. The calculator will adjust the EMI or tenure based on your choice. You'll also see how much total interest you save.</>
        },
        {
            question: "What are the main benefits of using EpiCred's EMI calculator for student loans?",
            answer: "It gives instant, accurate EMI estimates. You can add features like grace period, tranche disbursals, and prepayments. You also get a downloadable repayment schedule with full breakdowns."
        },
        {
            question: "Can international students use the EMI calculator for foreign education loans?",
            answer: <><span className='font-bold'></span>Yes, it works for both Indian and overseas loans. Just enter the loan value in INR and other details like tenure and rate. It gives a repayment estimate you can plan around.</>
        },
        {
            question: "Does the calculator support loans with step-up or step-down repayment plans?",
            answer: "Currently, it supports fixed EMI structures. Step-up/step-down features are not yet available. But you can plan custom repayments with prepayment entries."
        },
        {
            question: "Can I compare multiple education loan options using this calculator?",
            answer: <><span className='font-bold'>Yes,</span> run different scenarios by changing loan amount, tenure, or interest rate. You can compare EMIs, interest paid, and total cost. This helps you pick the best offer.</>
        },
        {
            question: "How does the EMI calculator handle moratorium periods and disbursal in tranches?",
            answer: "You can enter how long your moratorium is and when the loan is disbursed. The EMI adjusts based on interest-only or partial payment periods. It shows real repayment timelines based on actual loan terms."
        },
        {
            question: "Is the EMI calculator useful for co-applicants or parent guarantors?",
            answer: <><span className='font-bold'>Yes,</span> it helps co-borrowers understand their financial responsibility. They can view the monthly burden and total repayment. It's great for budgeting and shared planning.</>
        },
        {
            question: "Can the calculator estimate EMIs for refinancing an existing education loan?",
            answer: <><span className='font-bold'>Yes,</span> enter your outstanding loan balance and new interest rate. It calculates your revised EMI and interest savings. Good for comparing old and new loan options.</>
        },
        {
            question: "What happens to my EMI if I pay a lump sum during the study period?",
            answer: "The calculator shows two outcomes: reduced EMI or shorter loan tenure. You can choose what works best. It also shows the interest you save by prepaying early."
        },
        {
            question: "Which banks offer 100% financing without any margin money for studying abroad?",
            answer: "Some NBFCs like HDFC Credila and Avanse offer 100% financing for select courses and universities. Public sector banks like SBI may still ask for a 10–15% margin unless the course or institution falls under their premium list."
        }
    ]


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
