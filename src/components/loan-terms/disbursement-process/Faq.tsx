import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Can I get my disbursement done whenever I want?",
        answer:
            "The disbursement generally depends on the lender, as every lender has different policies. So, make sure that you make it clear with the lender so that you don’t miss your deadline.",
    },
    {
        question: "When you can expect to see your funds in your account after disbursement of your loan amount?",
        answer:
            "Once your application is approved, it will take around 10 – 15 days, and you will be able to see the disbursed amount in your bank account.",
    },
    {
        question: "What should I do if there's a delay in disbursement?",
        answer:
            "In case of a delay, you should contact your bank immediately to find out the cause of the delay and provide any additional information or documents they may require. If you are taking your education loan with the help of EpiCred, we will take care of everything. ",
    },
    {
        question: "Can the loan amount be disbursed directly to my account?",
        answer:
            "In most cases, the tuition fee is directly transferred to the university account. It is possible that you can get other amounts for your living expenses directly into your account.",
    },
    {
        question: "What documents will I need in the process of an education loan disbursement?",
        answer:
            "The main documents that you will require in the process of education loan disbursement are your admission letter, passport and visa, and a formal disbursement letter. ",
    },
    {
        question: "Is there any fee charged during the disbursement process?",
        answer:
            "Some banks or NBFCs may charge processing fees or administrative charges during disbursement. This varies by lender. Here are some:",
    },
    {
        question: "Can the disbursed amount be used for visa application as proof of funds?",
        answer:
            "Indeed, you can use your education loan sanction letter as proof of funds during the visa application process..",
    },
    {
        question: "Can I change the disbursement schedule later?",
        answer:
            "It depends on the lender. You may be allowed to modify the disbursement plan by submitting a formal request with valid reasons and supporting documents.",
    },

];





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
