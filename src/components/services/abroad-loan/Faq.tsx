import Head from 'next/head';
import FaqAccordion from '../common/FaqServices';

const faqDataEducationLoan = [
  {
    question: "What is the process for an education loan?",
    answer:
      "The first step is to find a lender. Then, you must fill out their application form, submit the required documents, and meet their preconditions. Once everything is verified, your loan will be approved and disbursed.",
  },
  {
    question: "How long does it take to get an education loan approved?",
    answer:
      "The approval timeline varies but generally takes from a few days to a few weeks depending on the lender and documentation completeness.",
  },
  {
    question: "Can I get an education loan for diploma or certificate courses abroad?",
    answer:
      "While many lenders prefer degree programs, some banks and NBFCs do offer loans for diplomas and professional courses at recognized institutions.",
  },
  {
    question: "Can I apply for an education loan without a co-applicant?",
    answer:
      "Yes, some lenders allow this, but they may require collateral or enforce stricter eligibility criteria.",
  },
  {
    question: "Which bank is the best for taking education loan for abroad studies?",
    answer:
      "There's no one-size-fits-all answer. It depends on your profile and requirements. However, SBI, ICICI, and HDFC are popular choices among students.",
  },
  {
    question: "How much loan can I get to study abroad?",
    answer:
      "The maximum education loan amount can go up to ₹2 crore, but this depends on your collateral and academic profile.",
  },
  {
    question: "Is it hard to get education loan to study abroad?",
    answer:
      "Yes, the process can be complex and documentation-heavy. However, platforms like EpiCred simplify the process by handling everything from eligibility to disbursement.",
  },
  {
    question: "Can I get a ₹25 lakhs education loan without property?",
    answer:
      "Yes, it's possible to get a ₹25 lakh loan without property if you have a co-applicant and a solid academic record.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why Do You Need an Education Loan for Abroad Studies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The cost of international education is rising day by day. This includes fees, living expenses other miscellaneous expenses. But for the majority of students, self-funding is not an option, and relying solely on personal savings or family support may not be enough. This is where an education loan for abroad studies becomes essential. A study abroad loan helps students to pursue their academic goals without financial stress. These loans not only cover tuition fees but also living costs, health insurance, study materials, and travel. More so, it helps students build their financial independence and they focus more on their studies not stressing about working part-time to meet their living expenses. Many banks and NBFCs offer flexible repayment options that allow students to start repaying once they secure a job after graduation."
      }
    },
    {
      "@type": "Question",
      "name": "Where to Get the Best Education Loan for Studying Abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "As we have discussed all the benefits and types of loans that will help you fund your study abroad dream, now let's discuss how you can choose the best option for you. At EpiCred, we make the process of obtaining a study abroad loan completely hassle-free. We know that funding an international education can be a big task for you, and that is why we assist students in securing the most suitable loan. From comparing lenders' interest rates to knowing the eligibility criteria and repayment conditions, our professionals help you every step of the way. Adding to that, we also collaborate with reputable financial institutions that provide affordable and uncomplicated loans without stress. We are always willing to assist, regardless of whether documentation, loan approval or disbursement is needed, so that the you are left with the most important thing which is studying."
      }
    },
    {
      "@type": "Question",
      "name": "How to Apply for a Student Loan for Studying Abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Step 1: Research & Compare Loan Options\nStep 2: Check Your Eligibility\nStep 3: Gather Required Documents\nStep 4: Submit Application & Verification Process"
      }
    },
    {
      "@type": "Question",
      "name": "What Important Terms Do You Need to Remember While Taking an Abroad Education Loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When you start looking for a loan to fund your studies abroad, there are certain terms that you should be aware of so that you can get the best loan according to your needs. Here is a list of the things you should keep in mind when you compare different study-abroad loan options:\n\nPrincipal Amount: This is the actual amount of money borrowed from the lender.\n\nInterest Amount: This pertains to the expense attached to a loan calculated according to the main sum plus the interest. Most of the time, the interest will not add up until the repayment window opens.\n\nRate of Interest: The interest rate can be either fixed or floating\n\nFixed ROI: The interest rate remains constant throughout the loan tenure.\n\nFloating ROI: Here, the interest rate fluctuates based on market conditions and it ultimately affects your monthly payments\n\nMoratorium Period: This is a period of time when you can take advantage of without worrying about paying anything back. Under normal circumstances, this period lasts between six months and one year after a course is finished, however, interest may still build during this time.\n\nRepayment Schedule: Another thing to remember is the repayment schedule. This will outline how you will repay your education loans through a series of scheduled payments. This will always vary depending on the lender and the amount you have taken as a loan."
      }
    },
    {
      "@type": "Question",
      "name": "What is the process for an education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The first step is to find a lender. Then, you must fill out their application form, submit the required documents, and meet their preconditions. Once everything is verified, your loan will be approved and disbursed."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to get an education loan approved?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The approval timeline varies but generally takes from a few days to a few weeks depending on the lender and documentation completeness."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get an education loan for diploma or certificate courses abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While many lenders prefer degree programs, some banks and NBFCs do offer loans for diplomas and professional courses at recognized institutions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I apply for an education loan without a co-applicant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, some lenders allow this, but they may require collateral or enforce stricter eligibility criteria."
      }
    },
    {
      "@type": "Question",
      "name": "Which bank is the best for taking education loan for abroad studies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There's no one-size-fits-all answer. It depends on your profile and requirements. However, SBI, ICICI, and HDFC are popular choices among students."
      }
    },
    {
      "@type": "Question",
      "name": "How much loan can I get to study abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The maximum education loan amount can go up to ₹2 crore, but this depends on your collateral and academic profile."
      }
    },
    {
      "@type": "Question",
      "name": "Is it hard to get education loan to study abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, the process can be complex and documentation-heavy. However, platforms like EpiCred simplify the process by handling everything from eligibility to disbursement."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get a ₹25 lakhs education loan without property?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, it's possible to get a ₹25 lakh loan without property if you have a co-applicant and a solid academic record."
      }
    }
  ]
};

const FaqPage = () => {
  return (
    <div className="mt-16">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>

      <FaqAccordion data={faqDataEducationLoan} />
    </div>
  );
};

export default FaqPage;
