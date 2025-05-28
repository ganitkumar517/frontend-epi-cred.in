import FaqAccordion from '../../services/common/FaqServices';

const faqBaroda = [
    {
        question: "What are the hidden charges of Bank of Baroda education loan?",
        answer:
            'For all educational loans, the Bank of Baroda levies no processing fees (no charges for collateral-free loans of up to Rs. 7.5 lakhs). For loan amounts exceeding Rs. 7.5 lakhs, a processing fee of 1% of the loan amount is levied but can be refunded in the event of the first disbursement.For "Baroda Scholar" scheme, 1% processing fee is payable, returnable on loan disbursal.',
    },
    {
        question: "Can I pay a Bank of Baroda education loan early?",
        answer:
            "Yes, you may repay a Bank of Baroda education loan prematurely. There is no charge made by the bank for premature repayment or full repayment of the loan. This provides the borrowers with a choice of repaying their loans before due dates without any additional charges. ",
    },
    {
        question: "How long does Bank of Baroda take to approve? ",
        answer:
            "Prodigy Finance does not ask for any collateral for education loans. They offer loans in two categories, co-signer and no co-signer loans. So, you can choose any one of theseBank of Baroda loan processing time is 7-14 working days. Through EpiCred, you can get your Bank of Baroda Finance education loan process done within 5 to 7 working days.",
    },
    {
        question: "Can I apply for a Bank of Baroda education loan if I haven't received my final admission letter yet?",
        answer:
            "You cannot submit an application for a Bank of Baroda education loan until you receive your final admission letter. One of the documents that the bank requires for processing your education loan application is the admission offer letter or admission letter of the school where you have been admitted.",
    },
    {
        question: "Is Bank of Baroda good for education loans?",
        answer:
            "Bank of Baroda is usually a safe bet for education loans in India, with several options to choose from with good interest rates and easy repayment terms. They offer loans for studies in India and abroad with advantages such as no collateral required for certain amounts and tax exemptions.",
    },
    {
        question: "Do I need a collateral or co-signer to apply for Bank of Baroda education loan?",
        answer:
            "Bank of Baroda has both options. Applicants can apply for a collateral free loan, but the amount will be maximum 40 lakhs. ",
    },
    {
        question: "Is there a concession for girl students?",
        answer:
            "Yes, a 0.50% concession in interest rate is offered to female students under eligible schemes.",
    },
    {
        question: "Does Bank of Baroda provide education loan insurance?",
        answer:
            "Yes. The bank may cover the loan with education loan insurance, and the premium can be financed as part of the loan.",
    },
];





const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqBaroda} />
        </div>
    );
};

export default FaqPage;
