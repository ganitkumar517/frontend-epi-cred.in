'use client'

import React, { useState } from 'react'
import ServiceBanner from '@/components/common/ServiceBanner';
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import ExploreLoan from './ExploreLoan';
import EducationLoan from './EducationLoan';
import TypesLoan from './TypesLoan';
import TypeProvider from './TypeProvider';
import ComparisonBanks from './ComparisonBanks';
import OurServices from '../abroad-loan/OurServices';
import BestEducationLoan from './BestEducationLoan';
import FinancialService from './FinancialService';
import BankLenders from '@/components/ad-page/BankLenders';
import DocumentLoan from './DocumentLoan';
import RepaymentProcess from './RepaymentProcess';
import CalculateEmi from './CalculateEmi';
import CountryCard from '../abroad-loan/Country';
import Review from '../common/Review';
import Footer from '@/components/common/Footer';
import Nav from '@/components/common/Nav';
import FaqPage from './Faq';
import ApplyEducationLoan from './ApplyEducationLoan';
import CounsellingForm from '@/components/common/forms/counselling/CounsellingForm';
import Cities from './Cities';
import AuthorName from '@/components/common/AuthorName';

const page = () => {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How To Calculate Education Loan EMI",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can calculate your education loan EMI (Equated Monthly Instalment) using the following formula: EMI = [P × R × (1 + R)n] / [(1 + R)n - 1], P = The principal amount, R = The rate of interest, n = The tenure, Example: Mr. Amit borrows an educational loan of Rs. 10 lakhs with an average interest rate of 12% for a period of two years, and then the EMI would be: P = 10 lakhs, R = 12 / 100 / 12 (converted to months), N = 2 years, EMI = Rs. 46,073"
        }
      },
      {
        "@type": "Question",
        "name": "How much loan can a student get in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In India, the amount you can get as a loan for education varies on several factors like the course, lender type, and loan type. But if we talk generally, the maximum amount is typically around ₹2 crore, and you can get a loan as low as ₹7.5 lakhs."
        }
      },
      {
        "@type": "Question",
        "name": "How to repay an education loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To repay your education loan on time, ensure the timely payment of your EMIs. Attempt refinancing, reducing the loan tenure, and making extra payments whenever possible to reduce the cost and duration of the loan."
        }
      },
      {
        "@type": "Question",
        "name": "What is the time period of an education loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Repayment terms for education loans generally range from 12 to 15 years with a moratorium period (repayment holiday) of 6 months to 1 year after course completion, depending on the lender and loan terms."
        }
      },
      {
        "@type": "Question",
        "name": "Who is eligible for student education loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Eligibility conditions for the education loan include: being an Indian national, having at least 50% in graduation and HSC, and admission into professional courses like medicine, engineering, or management at the graduate or postgraduate level."
        }
      },
      {
        "@type": "Question",
        "name": "Can I get a 20 lakhs education loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely, you can potentially secure an education loan of ₹20 lakh, especially for studying abroad. Some banks offer this amount without collateral, while others may require it based on their policies."
        }
      },
      {
        "@type": "Question",
        "name": "How much interest on student loans?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Education loan interest rates in India typically range from 8.55% to 11.75% per annum, depending on the lender, loan amount, and borrower's profile."
        }
      },
      {
        "@type": "Question",
        "name": "Which loan type is better?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Secured loans are often more budget-friendly due to lower interest rates as they're backed by collateral. Unsecured loans don’t require collateral but usually have higher interest rates."
        }
      },
      {
        "@type": "Question",
        "name": "Is it OK to take loan for education?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Taking an education loan is a smart step toward your academic and career goals. It provides access to quality education without immediate financial stress and offers benefits like flexible repayment, tax advantages, and credit history building."
        }
      },
    ]
  }
  const handleFormClose = () => {
    setIsDialogOpen(false);
  };
  return (
    <div>
      <Nav>
        <div className="home-page">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqSchemaData),
            }}
          />
          <ServiceBanner
            title="Education Loan"
            listItems={[
              "No Credit History Required",
              "Build Your U.S. Credit Score from Day One",
              "Easy Online Application",
              "Exclusive Student Rewards",
            ]}
            button1Text="Check Eligibility"
            button2Text="Apply Now"
            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
            absoluteImageClassName="xl:w-[400px] xl:h-[350px] lg:w-[300px] lg:h-[200px] w-[200px] h-[150px] "
            rightImageSrc="/refer-earn/credit-card.png"
            absoluteImageSrc="/refer-earn/credit.png"
            absoluteImageWidth={400}
            absoluteImageHeight={400}
            onButton1Click={() => router.push('/education-loan-eligibility-checker')}
            onButton2Click={() => null}
          />
          <ClaimFormDialog
            isShow={isDialogOpen}
            onClose={handleFormClose}
            prize="Education-Loan"
            onClickName="Education-loan"

          />
          <ExploreLoan />
          <EducationLoan />
          <TypesLoan />

          <TypeProvider />
          <BankLenders />
          <ComparisonBanks />
          <Cities />
          <DocumentLoan />
          <OurServices />
          <BestEducationLoan />
          <FinancialService />
          <ApplyEducationLoan />
          <RepaymentProcess />
          <CalculateEmi />
          <CountryCard />
          {/* <Review /> */}
          <div id='form' className='pt-16'>
            <CounsellingForm onClickName='apply now button' />
          </div>
          <FaqPage />
          <AuthorName authorId='Abhishek-Rawat-1' />
          <Footer />
        </div>
      </Nav>
    </div>
  )
}

export default page
