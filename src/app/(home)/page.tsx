
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import BookSession from '@/components/home/BookSession'
import DreamDestination from '@/components/home/DreamDestination'
import FAQ from '@/components/home/FAQ'
import HowItWorks from '@/components/home/HowItWorks'
import ImpactNumbers from '@/components/home/ImpactNumbers'
import LandingPage from '@/components/home/LandingPage'
import OurLoanPartners from '@/components/home/OurLoanPartners'
import OurTools from '@/components/home/OurTools'
import ReferPage from '@/components/home/ReferPage'
import Services from '@/components/home/Services'
import StudentStories from '@/components/home/StudentStories'
import React from 'react'
import type { Metadata } from 'next'
import StudentTestimonials from '@/components/ad-page/StudentTestimonials'
import BankLenders from '@/components/ad-page/BankLenders'
import Head from 'next/head'

export const metadata: Metadata = {
  title: 'EpiCred – Easy Education Loans for India & Abroad | Compare & Apply',
  description:
    'Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders. Apply hassle-free today!',
  openGraph: {
    title: 'EpiCred – Easy Education Loans for India & Abroad | Compare & Apply',
    description:
      'Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders. Apply hassle-free today!',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png',
        alt: 'EpiCred Home page Image',
      },
    ],
  },
  alternates: {
    canonical: 'https://epicred.in',
  },
}

export default function Page() {
  const organizationSchema = {
    "@context": "http://www.schema.org",
    "@type": "Organization",
    "name": "EpiCred",
    "description": "Get the best education loan for studying in India and abroad with EpiCred. Compare loan options, interest rates, and eligibility from top banks and lenders.",
    "url": "https://epicred.in/",
    "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
    "logo": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584377/og-images/kltzyifb6xmnyp8eozbj.png",
    "sameAs": [
      "https://www.linkedin.com/company/epicred/",
      "https://x.com/EpiCredofficial",
      "https://www.youtube.com/@epicred.official",
      "https://www.instagram.com/epicred.in/",
      "https://www.facebook.com/epicred.in/"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+91 896-883-9609",
        "contactType": "customer complaints",
        "areaServed": ["IN"]
      }
    ]
  }

  const faqSchema =
  {
     "@context": "https://schema.org",
     "@type": "FAQPage",
     "mainEntity": [
         {
             "@type": "Question",
             "name": "Why should I consider taking an education loan?",
             "acceptedAnswer": {
                 "@type": "Answer",
                 "text": "An education loan can help you pursue higher education without worrying about upfront costs. It allows you to focus on your studies while covering expenses like tuition, books, and living costs, which you can repay after securing a job."
             }
         },
         {
             "@type": "Question",
             "name": "What is EpiCred?",
             "acceptedAnswer": {
                 "@type": "Answer",
                 "text": "EpiCred is an education loan aggregator that helps students find and compare education loans from multiple banks and financial institutions."
             }
         },{ 

             "@type": "Question", 
         
             "name": "Why should I use EpiCred to find an education loan?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "EpiCred provides a comprehensive comparison of loan products, helping you find the best interest rates, terms, and conditions tailored to your needs." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "How does EpiCred simplify the loan process?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "EpiCred streamlines the loan application process by offering a one-stop platform to compare, apply, and track your education loan from various lenders." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Can EpiCred assist with loan documentation and approval?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Yes, EpiCred provides guidance on required documentation and helps facilitate the loan approval process with the chosen lender." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Is EpiCred's loan application process secure?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Absolutely. EpiCred uses advanced encryption and security measures to protect your personal and financial information throughout the application process." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Does EpiCred charge any fees for its services?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "EpiCred does not charge any fees for using its services. It earns through partnerships with financial institutions." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "How does EpiCred ensure that I get the best loan offer?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "EpiCred partners with a wide range of banks and financial institutions, allowing you to compare various loan options and select the one that best fits your requirements." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Who is eligible for an education loan?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Students who have secured admission to recognized institutions for higher studies in India or abroad are generally eligible. Some banks may also require a co-applicant, like a parent or guardian. However, you can get your loan sanctioned even before you have received the admit." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "What types of courses can be funded by an education loan?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Education loans typically cover a wide range of courses, including undergraduate, postgraduate, professional, and diploma courses in both India and abroad. Recently, banks, NBFCs, and fintech companies have started offering education loans for skill development courses as well." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Can working professionals apply for an education loan?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Yes, working professionals can apply for an education loan if they plan to pursue further studies." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "How much can I borrow through an education loan?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "The loan amount varies depending on the bank and the course. Generally, you can borrow up to 80% of your total cost from government banks and up to 100% from NBFCs and private banks." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Does the loan cover living expenses as well?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Yes, most education loans cover living expenses such as accommodation, food, travel, and other personal expenses, in addition to tuition fees." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "What is the interest rate on education loans?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Interest rates vary by bank but typically range from 10% to 13%, depending on the loan amount, applicant profile, and the country of study." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "When does the repayment period start?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Repayment usually starts 6-12 months after course completion." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Is collateral required for an education loan?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Loans from government banks up to ₹7.5 lakhs generally don’t require collateral. Loans above this amount usually require collateral like property, fixed deposits, or insurance." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Can EpiCred assist with loan documentation and approval?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Yes, EpiCred provides guidance on required documentation and helps facilitate the loan approval process with the chosen lender." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Does EpiCred charge any fees for its services?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "EpiCred does not charge any fees for using its services. It earns through partnerships with financial institutions." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Is EpiCred's loan application process secure?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Absolutely. EpiCred uses advanced encryption and security measures to protect your personal and financial information throughout the application process." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "Can EpiCred help with loans for studies abroad?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "Yes, EpiCred offers a range of loan options for both domestic and international education, helping you find the best financing for your studies abroad." 
         
             } 
         
           },{ 
         
             "@type": "Question", 
         
             "name": "How does EpiCred ensure that I get the best loan offer?", 
         
             "acceptedAnswer": { 
         
               "@type": "Answer", 
         
               "text": "EpiCred partners with a wide range of banks and financial institutions, allowing you to compare various loan options and select the one that best fits your requirements." 
         
             } 
         
           },{
             "@type": "Question",
             "name": "What happens if the borrower defaults?",
             "acceptedAnswer": {
                 "@type": "Answer",
                 "text": "In case of default, the bank may take legal action and enforce the collateral, if any, to recover the dues."
             }
         }
     ]
   };

  return (
    <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        ></script>
                    <script  type="application/ld+json"  dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}>
              
              </script>
      <Nav>
        <div className='home-page'>
          <LandingPage />
          <HowItWorks />
          <DreamDestination />
          <BankLenders />
          {/* <OurLoanPartners /> */}
          <ImpactNumbers />
          <OurTools />
          {/* <StudentStories /> */}
          <StudentTestimonials />
          <Services />
          <FAQ topic='home-page' />
          <BookSession />
          <ReferPage />
        </div>
        <Footer />
      </Nav>
    </>
  )
}