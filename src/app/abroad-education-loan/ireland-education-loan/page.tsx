import React from 'react'
import Ireland from '@/components/destination-page/ireland/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan for Ireland: Everything You Should Know  ",
    description:
        "Education loan for Ireland made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students ",
    openGraph: {
        title: "Education Loan for Ireland: Everything You Should Know ",
        description:
            "Education loan for Ireland made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students  ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "ireland Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/ireland-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "We can say Ireland is one of the top spots for students and for obvious reasons. If we talk about Trinity College Dublin, University College Dublin, and University College Cork, these universities are among the top universities globally. This is why a degree from an Irish university is very much respected. Also, Ireland is a country where English is spoken predominately and almost every course is taught in English only. Thus, an international student does not need to learn a different language, eliminating the language barrier.  \n\nIn addition to these two factors, another compelling reason to choose Ireland is the opportunity to stay back and work after graduation. After the completion of your program, if you start working there, and your job role falls in the Critical Skills Occupations List of the Ireland government, you can apply for permanent residency after just two years."
            }
        },
        {
            "@type": "Question",
            "name": "Is Ireland a good option for Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, indeed. Ireland is a good option for Indian students as there are many universities in Ireland that rank one of the top universities in the world."
            }
        },
        {
            "@type": "Question",
            "name": "How much student loan can I get to study in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "This is not fixed. The amount you will get as an education loan completely depends on your profile and the terms of the lender."
            }
        },
        {
            "@type": "Question",
            "name": "Should I take an international student loan in Ireland or from my home country?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is good to take an education loan from your home country because an international loan will cost more and has a higher interest rate."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% scholarship in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "An excellent academic record and relevant work experience significantly enhance scholarship eligibility."
            }
        },
        {
            "@type": "Question",
            "name": "How much Indian money is required to study in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To study in Ireland, you will need at least 22,00,000 Indian rupees a year. This amount includes tuition fees, living expenses and other expenses. But this is not a set figure and will change how you maintain your lifestyle, which university you are in and the city you live in."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 20 lakhs education loan for Ireland without collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can. There are many NMFCs that provide loans without collateral and can give 20 Lakhs easily."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount of student loans you can get?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you are a student going to Ireland for your studies, you can get a maximum of 1.5 CR."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan to study in Ireland if my CIBIL score is low?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, this is possible. You can get an education loan even if your CIBIL score is low. But you will have to provide something as collateral that has good value in monetary terms."
            }
        }
    ]
}

export default function page() {
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchemaData),
                }}
            />
            <Ireland />
        </div>
    )
}