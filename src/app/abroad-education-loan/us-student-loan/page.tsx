import React from 'react'
import Us from '@/components/destination-page/us-page/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "US Education Loan: Everything You Should Know ",
    description:
        "Find the best education loans to study in the USA. Learn about eligibility, interest rates, and how to apply easily.",
    openGraph: {
        title: "US Education Loan: Everything You Should Know",
        description:
            "Find the best education loans to study in the USA. Learn about eligibility, interest rates, and how to apply easily.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "US Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/us-student-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The US is very much in vogue at the moment for Indian students seeking abroad studies. To be precise, statistics indicate that during the 2023-24 academic year, there were around 330,000 students in American universities, a 23% increase from the previous year.  \n\nThere are plenty of reasons why this country is still popular among Indian students despite the fact that the cost is very high. The most obvious reason is that the USA has 25% of the world's top 100 universities. There are many big names in this list like Oxford, MIT, NYU and Harvard. These institutions offer globally recognized degrees and enormous research opportunities. Even the ROI is very high if we compare it to the universities of other countries."
            }
        },
        {
            "@type": "Question",
            "name": "How much student loan can I get to study in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "This completely depends on various factors like from where you are applying for your loan, your academic background, collateral you can provide, etc. If everything is good, you can get maximum 3 Cr as well."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% loan to study in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, this is possible. There are many private banks and NBFCs that provide 100% education loan. In order to get 100% education loan, they will evaluate your academic history and the prestige of the university you are applying to."
            }
        },
        {
            "@type": "Question",
            "name": "Who is eligible for study loan for the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To be eligible for an education loan for the USA, you need to between 16 to 35 years. With that, you need to be an Indian citizen and should have received an offer letter from a recognized university."
            }
        },
        {
            "@type": "Question",
            "name": "Should I take an international student loan in the USA or from my home country?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you avail of a student loan in America, interest is as low as 8% or as much as 19%. But better go for one back home, because interest over there is close to 10.25%."
            }
        },
        {
            "@type": "Question",
            "name": "Is USA a good option for Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "USA has remained the most desired destination for foreign students pursuing higher studies. US Citizenship and Immigration Services (USCIS) reports that 337,630 Indian students travelled to the USA for higher studies in 2024. Indian students in the US increased by 141.2% in 2024."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% scholarship in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "So, like, some colleges fully have a 100% tuition fee waiver, but others give you only a partial one. And then there are these groups that let you spend money on certain things only. And when it comes to scholarships, some only cover tuition and fees, but some cover airfare and other expenses as well."
            }
        },
        {
            "@type": "Question",
            "name": "How much Indian money is required to study in USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Education in the USA can be very variable in terms of cost based on the university, location, and course of study. Generally, undergraduate programs can cost between around ₹20 lakhs to ₹1 crore annually for tuition and living costs. For master's programs, the cost can be between ₹15 lakhs to ₹80 lakhs annually, based on the type of degree and institution. Other costs like accommodation, food, travel, and medical insurance also need to be added."
            }
        },
        {
            "@type": "Question",
            "name": "Which state is better in USA for Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The best state in the USA for Indian students is based on the quality of education, job market, and affordability. California is good for tech and startups but costly, whereas Texas is cheap in tuition fees and has a good job market. New York is good in universities and career opportunities but very costly to live. Massachusetts is for research work with Harvard and MIT but may be costly. Illinois and Georgia are for quality education at a reasonable price and expanding job markets. The best state is subjective based on your field of study, affordability, and career aspiration."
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
            <Us />
        </div>
    )
}
