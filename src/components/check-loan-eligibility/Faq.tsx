import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        "question": "What is the EpiCred Education Loan Eligibility Checker?",
        "answer": "It's a free online tool that helps you check if you're likely to get an education loan. You just enter some basic info about your course, college, and income. Based on that, the tool gives you an instant result—no paperwork or long wait."
    },
    {
        "question": "How does it work?",
        "answer": "We match your profile with current bank and NBFC loan rules. The tool checks if your course, college, and financials meet lender requirements. In seconds, you'll know if you're eligible and what you can do to improve your chances."
    },
    {
        "question": "Is it free to use?",
        "answer": <><span className='font-bold'>Yes,</span> completely free. You can check as many times as you want. We don't charge anything, and there are no hidden fees or payment pop-ups.</>
    },
    {
        "question": "What details do I need to use the checker?",
        "answer": "You'll need to enter your course type, college, loan amount, your or your co-applicant's income, and a few other quick inputs. It takes less than two minutes."
    },
    {
        "question": "Will I get a loan if the checker says I'm eligible?",
        "answer": "It means you have a good chance, but it's not a guarantee. Final approval depends on document verification, your credit report, and the lender's internal policies."
    },
    {
        "question": "Can I apply directly after checking eligibility?",
        "answer": <><span className='font-bold'>Yes.</span> If you're eligible, we guide you to trusted lending partners. You can go ahead and apply with confidence, knowing your profile fits.</>
    },
    {
        "question": "Does the tool cover all banks and NBCFs?",
        "answer": "It covers major banks and top NBCFs that offer education loans. We keep updating the system to reflect new rules and lenders, so your results stay relevant and useful."
    },
    {
        "question": "Can I check eligibility for studying abroad?",
        "answer": "Absolutely. The checker works for both Indian and international education loans. Just choose the right course type, and it will match you with lenders who support overseas studies."
    },
    {
        "question": "What if I have a low credit score?",
        "answer": "If your score is low, the tool suggests other ways to qualify. You might still be eligible by adding a strong co-applicant or choosing an NBFC with relaxed rules."
    },
    {
        "question": "Can I check eligibility without a co-applicant?",
        "answer": <><span className='font-bold'>Yes,</span> you can. But if your income is low or your credit score is weak, the tool may recommend adding a co-applicant. It helps improve your approval chances and lowers interest.</>
    },
    {
        "question": "Does it support non-traditional courses or short-term programs?",
        "answer": "Some lenders accept skill-based or short-term courses. The tool checks your course details and tells if lenders are open to it, so you don't waste time applying to the wrong ones."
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
