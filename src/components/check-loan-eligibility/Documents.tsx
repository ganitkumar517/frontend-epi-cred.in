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

const Documents = () => {
    const categories = Object.keys(documentData);
    const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
    const router = useRouter();
    const searchParams = useSearchParams(); 
    const stepParam = searchParams.get('step');
    const [currentStep, setCurrentStep] = useState<number>(1); 
  
    useEffect(() => {
      if (stepParam) {
        const parsedStep = parseInt(stepParam, 10);
        if (!isNaN(parsedStep)) {
          setCurrentStep(parsedStep);
        }
      }
    }, [stepParam]); 

    const handleNextStep = () => {
      const nextStep = currentStep + 1;
      if (nextStep <= 4) {  
        router.push(`/check-loan-eligibility?step=${nextStep}`, undefined);
      }
    };

    const handleTabChange = (index: number) => {
      setCurrentStep(index + 1);
      router.push(`/check-loan-eligibility?step=${index + 1}`, undefined);
    };

    const renderStepComponent = () => {
        switch (currentStep) {
          case 1:
            return <PersonDetails onNext={handleNextStep} />;
          case 2:
            return <AdmissionDetails onNext={handleNextStep} />;
          case 3:
            return <AcademicDetails onNext={handleNextStep} />;
          case 4:
            return <FinancialDetails />;
          default:
            return <PersonDetails onNext={handleNextStep} />;
        }
    };

    return (
        <Box sx={{ width: '70%', py: '44px', display: 'flex', justifyContent: 'center' , flexDirection: 'column' }}>
            <DocumentsTabs
                categories={categories}
                onChangeTab={handleTabChange}
                currentStep={currentStep - 1}  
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
