import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "How much interest is on education loans in Union Bank of India?",
        "answer": "Union Bank of India has separate loan schemes, and interest rates are different. Generally, interest rates will start from 9.25 and can go up to 12.50. The good thing is that it is a public sector bank, so interest rates will not be very high."
    },
    {
        "question": "Which bank is better for an education loan?",
        "answer": "A better bank for education loans depends on your individual requirements. You should always check for various factors like interest rates, moratorium periods, margin of money, etc. And then decide which one is better. Usually, public sector banks, Union Bank of India, SBI, and PNB provide better student-friendly education loans."
    },
    {
        "question": "Is education loan interest free?",
        "answer": "Education loans are not interest-free. You can get some help, such as subsidies from applying to some schemes offered by the government that will help reduce the interest rates."
    },
    {
        "question": "What if I don't pay my education loan?",
        "answer": "Defaulting on an education loan will affect your credit score. This will impact you negatively as you won't be able to take out another loan in your entire lifetime."
    },
    {
        "question": "Can a poor student get an education loan?",
        "answer": <><span className='font-bold'>Yes,</span> students from low-income families in India can get education loans. Government initiatives like the Central Sector Interest Subsidy Scheme (CSIS) and the Credit Guarantee Fund Scheme for Education Loans (CGFSEL) support students from economically weaker sections. These schemes offer interest subsidies and credit guarantees, helping make education loans more accessible and affordable.</>
    },
    {
        "question": "What is the repayment tenure for Union Bank of India education loans?",
        "answer": "Union Bank of India offers student-friendly repayment options, and you can repay your education loan up to 15 years after the moratorium period ends."
    },
    {
        "question": "What expenses are covered under the loan?",
        "answer": "The loan can be used to cover tuition fees, books, hostel/mess charges, travel (for abroad), exam fees, a laptop, and even insurance premiums if applicable."
    },
    {
        "question": "Is it mandatory for parents to be co-applicants for Union Bank of India education loans?",
        "answer": <><span className='font-bold'>Yes,</span> either the parents or a legal guardian must join as a co-applicant. For married applicants, the spouse can also be a co-applicant.</>
    }
]





const FaqPage = () => {
    return (
        <div className="mt-12">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
