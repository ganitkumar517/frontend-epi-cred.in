'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import DocumentsTabs from './DocumentsTab';
import { Box } from '@mui/material';
import { documentData } from './constant';
import PersonDetails from './PersonDetails';
import AdmissionDetails from './AdmissionDetails';
import AcademicDetails from './AcademicDetails';
import FinancialDetails from './FinancialDetails';
import { useRouter } from 'next/navigation';
import { usePostCheckLoanEligibilityMutation } from '@/store/api/toolsApi';

interface LoanEligibilityDetails {
  name: string;
  email: string;
  mobileNumber: string;
  countryCode: string; // e.g., "IN" for India
  agreeTerms: boolean;
  country: { name: string; countryId: string }; // Change from string to object
  course: string; // e.g., "Engineering"
  intake: string; // e.g., "2024"
  university: { universityName: string }; // Change from string to object
  admissionStatus: string; // e.g., "Waiting for Admission Letter"
  tenthMarks: number;
  twelfthMarks: number;
  ugMarks: number | null;
  pgMarks: number | null;
  loanAmount: number;
  loanType: string; // e.g., "Secured", "Unsecured"
  loanTenure: number; // in months
  coApplicantIncome: number;
  collateralType: string; // e.g., "Property", "Cash", etc.
  collateralValue: number;
  coApplicantCibilScore: number;
}

const Documents = () => {
  const categories = Object.keys(documentData);
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const stepParam = searchParams.get('step');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [saveData, { isLoading }] = usePostCheckLoanEligibilityMutation()
  const [details, setDetails] = useState<LoanEligibilityDetails>({
    name: '',
    email: '',
    mobileNumber: '',
    countryCode: 'IN',
    agreeTerms: false,
    country: { name: '', countryId: '' },
    course: '',
    intake: '',
    university: { universityName: '' },
    admissionStatus: '',
    tenthMarks: 0,
    twelfthMarks: 0,
    ugMarks: null,
    pgMarks: null,
    loanAmount: 0,
    loanType: '',
    loanTenure: 0,
    coApplicantIncome: 0,
    collateralType: '',
    collateralValue: 0,
    coApplicantCibilScore: 0,

  });

  const calculateScore = (details: LoanEligibilityDetails) => {
    let score = 0;

    // Thresholds for scoring categories
    const thresholds = {
      marksUGPG: {
        excellent: 90,
        good: 75,
        average: 50,
        poor: 0,
      },
      marksTenthTwelfth: {
        excellent: 95,
        good: 85,
        average: 60,
        poor: 0,
      },
      loanAmount: {
        high: 500000,
        medium: 300000,
      },
      loanTenure: {
        shortTerm: 12, // Tenure <= 12 months preferred
      },
      coApplicantIncome: {
        highIncome: 50000,
        mediumIncome: 30000,
      },
      collateralValue: {
        veryHigh: 1000000, // Collateral value significantly higher than loan
        high: 500000,
        medium: 250000,
        low: 150000, // Any positive collateral value
      },
    };

    // Scoring function for marks with a max score of 3 per category
    // const scoreForMarks = (marks: number) => {
    //   if (marks >= thresholds.marks.excellent) return 3;
    //   if (marks >= thresholds.marks.good) return 2;
    //   if (marks >= thresholds.marks.average) return 1;
    //   if (marks > thresholds.marks.poor) return 0.5;
    //   return 0;
    // };

    const scoreForUGPGMarks = (marks: number) => {
      if (marks >= thresholds.marksUGPG.excellent) return 3;
      if (marks >= thresholds.marksUGPG.good) return 2;
      if (marks >= thresholds.marksUGPG.average) return 1;
      if (marks > thresholds.marksUGPG.poor) return 0.5;
      return 0;
    };

    // Scoring function for 10th & 12th marks (max score: 3 per category)
    const scoreForTenthTwelfthMarks = (marks: number) => {
      if (marks >= thresholds.marksTenthTwelfth.excellent) return 2;
      if (marks >= thresholds.marksTenthTwelfth.good) return 1.5;
      if (marks >= thresholds.marksTenthTwelfth.average) return 1;
      if (marks > thresholds.marksTenthTwelfth.poor) return 0.5;
      return 0;
    };


    // Marks scoring (max of 9 points total)

    score += Math.min(3, scoreForTenthTwelfthMarks(Number(details.tenthMarks)) + scoreForTenthTwelfthMarks(Number(details.twelfthMarks)));
    if (details.pgMarks && Number(details.pgMarks) > 0) { // Check if pgMarks is not null and positive
      score += Math.min(2, scoreForUGPGMarks(Number(details.ugMarks ?? 0)) + scoreForUGPGMarks(Number(details.pgMarks ?? 0)));
    }
    // If PG marks are provided, add their score (max 3 points)

    // Loan type scoring (max 2 points)
    score += details.loanType === 'Secured' ? 2 : 1;

    const loanTenure = Number(details.loanTenure) || 12;
    console.log(loanTenure, 'this is loan tenure')

    // Loan tenure scoring (max 1 point)
    if (loanTenure <= thresholds.loanTenure.shortTerm) score += 1;

    // Co-applicant income scoring (max 2 points)
    if (Number(details.coApplicantIncome) > thresholds.coApplicantIncome.highIncome) score += 2;
    else if (Number(details.coApplicantIncome) > thresholds.coApplicantIncome.mediumIncome) score += 1;
    // Collateral type scoring (max 2 points)
    if (details.collateralType === 'property') score += 2;
    else if (details.collateralType === 'gold') score += 2;
    else if (details.collateralType === 'fd') score += 1;
    // Collateral value scoring (max 4 points)
    const collateralValue: number = parseInt(details.collateralValue as unknown as string, 10); // Ensure collateralValue is treated as a number
    if (collateralValue > Number(details.loanAmount)) {
      score += 4; // Best score if collateral value exceeds loan amount
    } else if (collateralValue > thresholds.collateralValue.high) {
      score += 2;
    } else if (collateralValue > thresholds.collateralValue.medium) {
      score += 1;
    } else if (collateralValue > thresholds.collateralValue.low) {
      score += 0.5;
    }

    return Math.min(10, score); // Ensure the maximum score is capped at 10
  };



  const [result, setResult] = useState<{ score: number; eligibility: string } | null>(null);
  const [items, setItems] = useState([0]);
  const handleCalculate = () => {
    const score = calculateScore(details);
    const eligibility = score >= 6 ? 'Eligible' : score >= 4 ? 'May be Eligible' : 'Not Eligible';
    setResult({ score, eligibility });
    saveData({
      ...details,
      country: details.country?.name, // Accessing name from the country object
      university: details.university?.universityName, // Accessing universityName from the university object
      score,
      eligibility
    })
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    // Scroll to the current step component when the page is rendered for the first time
    if (stepComponentRef.current) {
      const elementPosition = stepComponentRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 120; // 100px margin from top

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []); // Empty dependency array to run only on the first render

  useEffect(() => {
    if (stepParam) {
      const parsedStep = parseInt(stepParam, 10);
      if (!isNaN(parsedStep)) {
        setCurrentStep(parsedStep);
      }
    }
  }, [stepParam]);

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1);
    setItems((prev) => [...prev, currentStep]);

    // Use setTimeout to ensure the new component is rendered before scrolling
    setTimeout(() => {
      if (stepComponentRef.current) {
        const elementPosition = stepComponentRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 120; // 100px margin from top

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleTabChange = (index: number) => {
    if (items.includes(index)) {
      setCurrentStep(index + 1);
    }
  };
  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <PersonDetails onNext={handleNextStep}  details={details} setDetails={setDetails} />;
      case 2:
        return <AdmissionDetails onNext={handleNextStep} details={details} setDetails={setDetails} />;
      case 3:
        return <AcademicDetails onNext={handleNextStep} details={details} setDetails={setDetails} />;
      case 4:
        return <FinancialDetails onNext={handleCalculate} details={details} setDetails={setDetails} result={result?.score || 0} />;
      default:
        return <></>;
    }
  };

  const stepComponentRef = useRef<HTMLDivElement>(null);

  return (
    <Box
      className="px-4 md:px-0"
      sx={{
        width: { xs: '100%', sm: '85%', md: '70%' },
        py: '44px',
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        mx: 'auto',
      }}
    >
      <DocumentsTabs
        categories={categories}
        onChangeTab={handleTabChange}
        currentStep={currentStep - 1}
        items={items}
        setItems={setItems}
      />
      <div className='pt-8' ref={stepComponentRef}>
        {renderStepComponent()}
      </div>
      <style>{`
            .MuiTypography-root{
                font-family: Sarabun, sans-serif !important;
            }
            `}</style>
    </Box>
  );
};

export default Documents;
