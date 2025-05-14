import FaqAccordion from '../../components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "Can I open a UK bank account from India before travelling?",
        answer:
            "Absolutely! With the help of Epicred, you can open your UK student bank account even before you reach India. This will save you time, your loan is arranged easily, and you can monitor your spending as soon as you reach it.",
    },
    {
        question: "Is it mandatory to have a UK address to open a bank account?",
        answer:
            "Most UK high street banks require a local UK address. However, with our ICICI Bank UK process, you don’t need a UK address at the time of account opening.",
    },
    {
        question: "Will I get a debit card with the account I open in UK?",
        answer:
            "Yes, you will also get a debit card when you open an account in the UK. There will be some limits on withdrawals and purchases, but that will be enough to meet your monthly expenses.",
    },
    {
        question: "Is there any fee to open a UK bank account for international students?",
        answer:
            "In the UK, most banks do not charge a fee to open a basic current account for personal use, including accounts tailored for international students.  For example, many banks like Barclays, HSBC and NatWest will let you open your account without charging anything.",
    },
    {
        question: "Which bank is best for Indian students in the UK?",
        answer:
            "If you are considering opening a bank account in the UK as an Indian student, ICICI UK is the most popular and reliable choice.",
    },
    {
        question: "Can I use my student UK account for education loan disbursement?",
        answer:
            "Yes, you can use your UK student account for education loan disbursement, but it depends on the specific requirements of your lender and the type of loan. Typically, tuition fees are disbursed directly to the university. However, for living expenses, the loan can be disbursed to the student's account",
    },
    {
        question: "Why should I open a UK bank account before arriving?",
        answer:
            "You should open your UK bank account before arriving because that is going to help you in many ways, like it will help you get accommodation easily and you won’t have to worry about last-minute documentation.",
    },
];



const FaqPage = () => {
    return (
        <div className="mt-16">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqDataEducationLoan} />
        </div>
    );
};

export default FaqPage;
