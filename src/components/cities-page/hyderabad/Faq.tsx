import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I’ve got admission into a college in the UK. Can I get a loan from Hyderabad even if the college is abroad?",
        "answer": "You will easily get an education loan to study in the UK from Hyderabad. There are many banks and NBFCs that provide education loans to study in the UK. You just need to have your documents ready."
    },
    {
        "question": "I live in Hyderabad but my college is in Bangalore. Can I still get a loan here?",
        "answer": "Yes, it is possible to get an education loan in Hyderabad even if your college is in Bangalore. The lender may ask for some extra documents, but these documents are easy to arrange, and you will not face any difficulties."
    },
    {
        "question": "Which bank gives the lowest interest rate on education loans in Hyderabad?",
        "answer": "In the context of interest rates, public banks like SBI and Bank of Baroda charge lower. On the other hand, NBFCs can charge a little more but they also provide you flexibility."
    },
    {
        "question": "My parents don’t have a regular income. Can I still get an education loan?",
        "answer": "It depends. If your co-applicant does not have a stable income, it may be tough to get a loan from public banks. But some NBFCs or international lenders might still consider your case based on your academic profile or if you offer collateral."
    },
    {
        "question": "I am going to study in the US next year. When should I start applying for a loan?",
        "answer": "You should start the loan process as soon as you get your admission letter. In fact, you can even begin a little earlier. Some lenders allow you to start the application process before you receive the admission letter, and they give final approval once the letter is submitted."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "You can still apply for an education loan. If you have already paid part of your fees, you can take a loan for the remaining part. You will just need to provide the right documents, like a fee slip or related documents."
    },
    {
        "question": "Is it better to take an education loan from a bank or an NBFC in Hyderabad?",
        "answer": "It varies with your priority. Banks charge a lower rate of interest but take their own time to approve, and for more expensive loans, collateral may be asked. NBFCs are relatively more willing and offer larger loan sizes without collateral. The catch is that their interest rates are marginally higher."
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
