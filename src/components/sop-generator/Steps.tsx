"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import University from "./PersonalInformation";
import AcademicDetails from "./AcademicDetails";
import WorkExperience from "./WorkExperience";
import ExtraCurricular from "./ExtraCurricular";
import Projects from "./Projects";
import FinancialBackground from "./FinancialBackground";
import CommunityService from "./CommunityService";
import Motivation from "./Motivation";
import Program from "./Program";
import FutureGoals from "./FutureGoals";

const Steps = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stepParam = searchParams.get("step");
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [data, setData] = useState({});
  console.log(data, "data")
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
    if (nextStep <= 10) {
      router.push(`/sop-generator?step=${nextStep}`, undefined);
    }
  };

  const handlePreviousStep = () => {
    const prevStep = currentStep - 1;
    if (prevStep > 0) {
      router.push(`/sop-generator?step=${prevStep}`, undefined);
    }
  };

  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <University onNext={handleNextStep} setData={setData} />;
      case 2:
        return (
          <AcademicDetails
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
          />
        );
      case 3:
        return (
          <Projects onNext={handleNextStep} onPrevious={handlePreviousStep} setData={setData} />
        );
      case 4:
        return (
          <FinancialBackground
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
          />
        );

      case 5:
        return (
          <WorkExperience
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
          />
        );
      case 6:
        return (
          <ExtraCurricular
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
          />
        );
      case 7:
        return (
          <CommunityService
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
          />
        );
      case 8:
        return (
          <Motivation onNext={handleNextStep} onPrevious={handlePreviousStep} setData={setData} />
        );
      case 9:
        return (
          <Program onNext={handleNextStep} onPrevious={handlePreviousStep} setData={setData} />
        );
      case 10:
        return (
          <FutureGoals onPrevious={handlePreviousStep} setData={setData} />
        );
      default:
        return <University onNext={handleNextStep} setData={setData} />;
    }
  };

  return <div id='sop-generator'>{renderStepComponent()}</div>;
};

export default Steps;
