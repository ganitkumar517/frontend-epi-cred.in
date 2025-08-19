import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission into Panjab University. Can I apply for an education loan right now?",
        "answer": "Yes, you should apply for an education loan right now. You should collect all the necessary documents so that you do not have to rush and make mistakes at the last minute. This may cause you to miss the deadline to pay the fees."
    },
    {
        "question": "Which banks in Chandigarh offer education loans without collateral?",
        "answer": "There are any options in Chandigarh for a collateral-free education loan. Many private banks and NBFCs like ICICI Bank, Avanse, InCred Finance, and Credila offer unsecured education loans. But you need to have a co-applicant, and your academics need to be strong."
    },
    {
        "question": "Can I apply for a loan before receiving an admit letter?",
        "answer": "In most cases, banks ask for an admission letter to proceed with your education loan application. However, there are some lenders that start the process pre-admission as well. The final disbursal happens when you receive an unconditional admission letter."
    },
    {
        "question": "Do lenders in Chandigarh offer loans for diploma or certificate courses?",
        "answer": "It is possible but the decision depends on the course and the lender. Some banks and NBFCs fund diploma, vocational, or short-term certificate programs if the course is from a recognized institute and leads to good career prospects. The loan amount and terms might be different from a full-time degree loan."
    },
    {
        "question": "Which bank gives the fastest education loan approval in Chandigarh?",
        "answer": "If you are looking for a faster approval, NBFCs are the best choice because their process is not lengthy. On the other hand, public sector banks have a lengthy process. While NBFCs normally take 10 to 15 days, public banks can take around 3 to 4 weeks. Private banks are also a good choice; they are not as fast as NBFCs but faster than public banks."
    },
    {
        "question": "Do I need to visit bank branches in Chandigarh, or can I apply online?",
        "answer": "Most of the things happen online these days. However, in some cases, you may need to visit the branch as well. With EpiCred, you can minimize your efforts and get your education loan disbursed in a short time without visiting the branch."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Yes, definitely! If you have already paid part of your tuition fee and want to take a loan for the rest of the fee, you can definitely do so. Just provide whatever documents the lender requires you to, and you'll receive money as an educational loan."
    },
    {
        "question": "I am going to study in the US next year. When should I start applying for a loan?",
        "answer": "You can start applying for your education loan as soon as you receive your admission letter. This will help you not rush at the last moment and take time to choose what is best for you."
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
