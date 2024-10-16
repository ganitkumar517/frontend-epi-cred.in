'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import DocumentsTabs from './DocumentsTab';
import { Box } from '@mui/material';
import { documentData } from './constant';
import PersonDetails from './PersonDetails';
import AdmissionDetails from './AdmissionDetails';
import AcademicDetails from './AcademicDetails';
import FinancialDetails from './FinancialDetails';
import { useRouter } from 'next/navigation';

interface LoanEligibilityDetails {
  name: string;
  email: string;
  mobileNumber: string;
  countryCode: string; // e.g., "IN" for India
  agreeTerms: boolean;
  country: string; // e.g., "India"
  course: string; // e.g., "Engineering"
  intake: string; // e.g., "2024"
  university: string; // e.g., "XYZ University"
  admissionStatus: string; // e.g., "Waiting for Admission Letter"
  tenthMarks: number;
  twelfthMarks: number;
  ugMarks: number;
  pgMarks: number;
  loanAmount: number;
  loanType: string; // e.g., "Secured", "Unsecured"
  loanTenure: number; // in months
  coApplicantIncome: number;
  collateralType: string; // e.g., "Property", "Cash", etc.
  collateralValue: number;
}

const Documents = () => {
  const categories = Object.keys(documentData);
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const stepParam = searchParams.get('step');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [details, setDetails] = useState<LoanEligibilityDetails>({
    name: '',
    email: '',
    mobileNumber: '',
    countryCode: 'IN',
    agreeTerms: false,
    country: '',
    course: '',
    intake: '',
    university: '',
    admissionStatus: '',
    tenthMarks: 0,
    twelfthMarks: 0,
    ugMarks: 0,
    pgMarks: 0,
    loanAmount: 0,
    loanType: '',
    loanTenure: 0,
    coApplicantIncome: 0,
    collateralType: '',
    collateralValue: 0,
  });


  const calculateScore = (details: LoanEligibilityDetails) => {
    let score = 0;

    // Scoring based on marks
    if (details.tenthMarks >= 90) score += 2;
    else if (details.tenthMarks >= 75) score += 1;
    else if (details.tenthMarks > 50) score += 0.5; // Added condition for 50 > marks >= 70

    if (details.twelfthMarks >= 90) score += 2;
    else if (details.twelfthMarks >= 75) score += 1;
    else if (details.twelfthMarks > 50) score += 0.5; // Added condition for 50 > marks >= 70

    if (details.ugMarks >= 85) score += 3;
    else if (details.ugMarks >= 70) score += 2;
    else if (details.ugMarks >= 50) score += 1;
    else if (details.ugMarks > 0) score += 0.5; // Added condition for 0 > marks < 50

    if (details.pgMarks >= 85) score += 3;
    else if (details.pgMarks >= 70) score += 2;
    else if (details.pgMarks >= 50) score += 1;
    else if (details.pgMarks > 0) score += 0.5; // Added condition for 0 > marks < 50

    // Loan Amount impact (deduct points for higher amounts)
    if (details.loanAmount > 500000) score -= 2;
    else if (details.loanAmount > 300000) score -= 1;

    // Loan Type (assuming secured loans are preferred)
    if (details.loanType === 'Secured') score += 2;
    else if (details.loanType === 'Unsecured') score += 1;

    // Loan Tenure (shorter tenure preferred)
    if (details.loanTenure <= 12) score += 1;

    // Co-applicant Income scoring
    if (details.coApplicantIncome > 50000) score += 2;
    else if (details.coApplicantIncome > 30000) score += 1;

    // Collateral Type (assuming cash or property is better)
    if (details.collateralType === 'Property') score += 2;
    else if (details.collateralType === 'Cash') score += 1;

    // Collateral Value scoring (e.g., higher value gives more score)
    if (details.collateralValue > 1000000) score += 3; // Example for high collateral
    else if (details.collateralValue > 500000) score += 2;
    else if (details.collateralValue > 250000) score += 1;
    else if (details.collateralValue > 0) score += 0.5; // For any positive value

    return score;
  };


  const [result, setResult] = useState<{ score: number; eligibility: string } | null>(null);
  const [items, setItems] = useState([0]);
  const handleCalculate = () => {
    const score = calculateScore(details);
    const eligibility = score >= 7 ? 'Eligible' : score >= 5 ? 'May be Eligible' : 'Not Eligible';
    setResult({ score, eligibility });
  };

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
    setItems((prev) => [...prev, currentStep])
  };

  const handleTabChange = (index: number) => {
    if (items.includes(index)) {
      setCurrentStep(index + 1);
    }
  };
  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <PersonDetails onNext={handleNextStep} details={details} setDetails={setDetails} />;
      case 2:
        return <AdmissionDetails onNext={handleNextStep} details={details} setDetails={setDetails} />;
      case 3:
        return <AcademicDetails onNext={handleNextStep} details={details} setDetails={setDetails} />;
      case 4:
        return <FinancialDetails onNext={handleCalculate} details={details} setDetails={setDetails} />;
      default:
        return <></>;
    }
  };

  console.log(result, "this is result")
  return (
    <Box sx={{ width: '70%', py: '44px', display: 'flex', justifyContent: 'center', flexDirection: 'column' }}>
      <DocumentsTabs
        categories={categories}
        onChangeTab={handleTabChange}
        currentStep={currentStep - 1}
        items={items}
        setItems={setItems}
      />
      <div className='pt-8'>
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
