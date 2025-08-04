import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "Can I convert Indian currency to US currency?",
        answer: <><span className='font-bold'>Yes,</span> you can easily convert any currency using this Currency Converter.",</>
    },
    {
        question: "Can I get the real value of currency?",
        answer: <><span className='font-bold'>Yes,</span> you can exactly get the real value while using the Currency converter.",</>
    },
    {
        question: "What are the benefits of using a Currency Converter?",
        answer: <><div className='flex flex-col gap-5'>
            <p>Here are the top 5 benefits of using the Currency Converter. </p>

            <p>Instant Results: Get your currency conversion estimates in seconds.No waiting around or complicated calculations.</p>

            <p>Accurate & based on real data: EpiCred uses the latest currency rates to give you the most accurate estimates.</p>

            <p>Customized & User - friendly: You can easily factor in things like moratorium periods, how your loan is disbursed, and processing fees.Plus, you can choose different EMI options based on your needs.</p>

            <p>Easy to Use: The converter is super easy to use, so anyone can use it, whether you’re a student, parent, or co- applicant.</p>

            <p>Free of cost: You can access everything without paying a penny.No hidden fees or surprises.</p>
        </div></>,
    },
    {
        question: "How can I use a currency converter application? ",
        answer: <><div className='flex flex-col gap-5'>
            <p>The Currency Converter works in 2 steps. Here are the steps given</p>

            <p>Step 1: Enter the Local currency and the currency you want to convert & add your amount.</p>

            <p>Step 2: Select the Convert value, and you will get your result.</p>

            <p>2 quick steps can help plan in better estimate of your budget.</p></div></>,
    },
    {
        question: "Is this tool free to use and access?",
        answer: <><span className='font-bold'>Yes,</span> it's completely free to use. You can check out more tools on the EpiCred website, which helps students in the study abroad process.",</>
    },
];



const FaqPage = () => {
    return (
        <div className="">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl  text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>

            <FaqAccordion data={faqDataEducationLoan} />
        </div>
    );
};

export default FaqPage;
