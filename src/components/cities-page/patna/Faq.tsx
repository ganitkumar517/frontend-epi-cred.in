import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I live in Gomti Nagar. Can I get an education loan without visiting the bank?",
        "answer": "Yes, you can. Most banks and NBFCs have gone online recently. This means you can submit your application online and upload all your documents. EpiCred can help you in this process to make things easier for you and even get the best deal."
    },
    {
        "question": "Do I need to show property as security for the loan?",
        "answer": "This is not necessary. You do not need to show property papers for an education loan until it is a secured education loan. Unsecured loans do not have collateral requirements."
    },
    {
        "question": "Which banks in Lucknow offer the lowest interest rates for education loans?",
        "answer": "Public sector banks like SBI and Bank of Baroda generally offer lower interest rates. They also provide special offers for select institutions. But sometimes NBFCs like Credila or Avanse can offer better deals based on your profile. It is best to compare your options before choosing."
    },
    {
        "question": "I’m going abroad for my Master’s. What’s the maximum loan amount I can get?",
        "answer": "If you are going abroad, you can get up to 2cr. But the exact amount will depend on different scenarios. If it is a public sector bank, you may need collateral for higher amounts, like more than INR 20 lakhs. In case you are taking an education loan from an NBFC, you can get 100% financing without any collateral, but the interest rate will be slightly higher."
    },
    {
        "question": "I have received a conditional offer letter. So, can I still apply for an education loan or not?",
        "answer": "You can definitely apply for an education loan with a conditional offer letter because there are some banks and NBFCs that start the loan process pre-admission. The disbursement will happen only if you get an unconditional offer letter after that."
    },
    {
        "question": "Does CIBIL score matter for student loans?",
        "answer": "CIBIL score of your co-applicant matters if you are taking an unsecured education loan. In unsecured education loans, as you do not pledge any collateral, lenders see your academic records and the potential for earning after the particular program. But one more thing they look into is your co-applicant's financial history, and a good CIBIL score of a co-applicant can really increase your chances of getting an education loan approved."
    },
    {
        "question": "I don’t have a PAN card yet. Can I still apply?",
        "answer": "You will need a PAN card for most financial transactions, and an education loan is no exception. So, it is better that you apply as soon as possible for one so that you get enough time to compare different education loan options."
    },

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
