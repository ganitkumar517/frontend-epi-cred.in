import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I am from Sector 56 in Gurugram. Can I get a loan even if my college is in Bangalore?",
        "answer": "Yes, that is absolutely possible. You can get an education loan even if you want to study in a different city. There are several banks and NBFCS in Gurugram that provide this facility."
    },
    {
        "question": "Do I need to have a co-applicant if I'm applying for a loan?",
        "answer": "In most cases, the lender will ask for a co-applicant. So, it is almost necessary, and if you are going for an unsecured education loan, a co-applicant matters a lot. The reason is that they also look at the financial history of your co-applicant when applying for an unsecured education loan. Usually, a parent, sibling, or legal guardian can become your co-applicant."
    },
    {
        "question": "What is the maximum amount I can get from an education loan in Gurugram?",
        "answer": "This depends on whether you are planning to study in India or abroad. If you are seeking an education loan in India, most lenders will provide a maximum of INR 50 lakhs. On the other hand, this amount can be as high as 3cr if you're going abroad, as the costs are high."
    },
    {
        "question": "Can I get a loan without offering any collateral?",
        "answer": "Yes, you can get an education loan even if you do not have collateral. But you will need to have a co-applicant. Plus, your co-applicant's CIBIL score should be good, at least over 720. This will increase your chances of getting an education loan without any collateral."
    },
    {
        "question": "Which bank gives the lowest interest rate for education loans in Gurugram?",
        "answer": "In most cases, public banks are the best options if you want to get the lowest interest rates for an equated loan in Gurugram. Banks like SBI and Bank of Baroda are well-known for this."
    },
    {
        "question": "I have received a conditional offer letter. So, can I still apply for an education loan?",
        "answer": "Yes, it is possible. There are many banks and NBFCs that start the procedure of education loan pre-admission. You can just apply and submit all the documents and the sanction will be done once you receive your unconditional offer letter."
    },
    {
        "question": "My plan is to study in the US next year. When should I start applying for a loan?",
        "answer": "You should start the process as soon as you get your admission letter. You can start even slightly before that because some lenders also start the process before the admission letter, and then they sanction it once you have received the letter."
    },
    {
        "question": "I need the loan quickly. Which lenders in Gurugram process education loans the fastest?",
        "answer": "If you need your education loan quickly, it is a good idea to go with NBFCs because they have a shorter processing time compared to public sector banks. There may be NBFCs like InCred Finance, Auxilo, Avanse, and Prodigy Finance. All these NBFCs will expedite the process, and if you are struggling, EpiCred can help in that situation. We will help you get your education loan in the shortest time possible."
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
