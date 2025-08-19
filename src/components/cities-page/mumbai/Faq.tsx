import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Do Mumbai-based students get any special benefits while applying for an education loan?",
        "answer": "There are no specific extra benefits. But students in Mumbai have easier access to education loans as there are many branches of multiple banks and NBFCs. This can be helpful for in person support and communication."
    },
    {
        "question": "In how many days does an education loan get sanctioned in Mumbai?",
        "answer": "Well, it all depends on you. If all of your documents are ready, you can expect the sanction within 12 to 20 days. But NBFCs are a bit quicker, where you can get your education loan approved within 7 to 15 days. Delays occur when any of the documents are missing or if the collateral needs to be evaluated physically."
    },
    {
        "question": "Do lenders in Mumbai require local address proof for education loan processing?",
        "answer": "Some lenders may ask for local address proof or a current residence proof if you are applying through a branch in Mumbai. In case you are a local resident, your Aadhaar or utility bills will be enough. Non-residents are also eligible to apply; they may be asked to submit some extra documents."
    },
    {
        "question": "I'm looking for an education loan in Mumbai. Which banks should I be checking first for the best rates and offers?",
        "answer": "In a city like Mumbai, there's a lot of competition, which you can use to your advantage. You will find that the big players like the State Bank of India, Bank of Baroda, and ICICI Bank are often the go-to choices. Their major branches in the city have dedicated staff who only handle education loans, so they really know the process inside and out."
    },
    {
        "question": "Is it possible to get an education loan in Mumbai without even visiting a bank?",
        "answer": "With EpiCred’s support, you can definitely get your education loan approved without stepping out of the house. We take care of the entire process so you can relax and wait for the disbursement."
    },
    {
        "question": "How much funding can I expect from an education loan if I apply from Mumbai?",
        "answer": "Depending on your university, course, and destination country, the loan amount usually ranges between INR 15 lakhs and 75 lakhs. With EpiCred, students from Mumbai have secured loans even above INR 1 crore for top global institutions with the right documentation and collateral."
    },
    {
        "question": "Can I get an education loan in Mumbai without collateral?",
        "answer": "Yes, why not? It is very easy to get an education loan without any collateral in a city like Mumbai. You will find many options. Most of them will ask you for a co-applicant."
    },
    {
        "question": "If my offer letter is conditional, can I still apply for an education loan?",
        "answer": "It is possible. You can start your education loan application process with a conditional offer letter. However, the sanction will happen only if you provide an unconditional offer letter later. EpiCred helps track this and ensures timely document updates to the lender."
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
