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
interface Data {
  personalDetails?: {
    fullName: string;
    email: string;
    country: string;
    university: string;
    program: string;
    phone: string;
  };
  AcademicDetails?: {
    highestEducation: string;
    university: string;
    fieldOfStudy: string;
    gpa: number;
    relevantCourses?: string;
    achievements?: string;
  };
  projectDetails?: {
    significantProjects: string;
    projectDescription?: string;
    projects?: string[];
  };
  FinancialBackground?: {
    financialChallenges: string;
    managementStrategies: string;
  };
  WorkExperience?: Array<{
    companyName: string;
    skillsLearned: string;
    jobTitle: string;
    jobDescription: string;
    projects?: string;
  }>;
  ExtraCurricular?: {
    organizationName: string;
    role: string;
    responsibility: string;
    awards: string[];
  };
  CommunityService?: string[];
  participated?: string;
  Motivation?: {
    programOption: string;
    universityOption: string;
    programInput?: string;
    universityInput?: string;
  };
  program?: {
    selectedOption: string;
    inputValue: string;
  };
  careerGoal?: string;
}
const Steps = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stepParam = searchParams.get("step");
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [data, setData] = useState<Data>({});

  useEffect(() => {
    if (stepParam) {
      const parsedStep = parseInt(stepParam, 10);
      if (!isNaN(parsedStep)) {
        setCurrentStep(parsedStep);
        window.scrollTo(0, 400);
      }
    }
  }, [stepParam]);
  const handleNextStep = () => {
    const nextStep = currentStep + 1;
    if (nextStep <= 10) {
      router.push(`/sop-generator?step=${nextStep}`, undefined);
      setCurrentStep(nextStep);
    }
  };

  const handlePreviousStep = () => {
    const prevStep = currentStep - 1;
    if (prevStep > 0) {
      router.push(`/sop-generator?step=${prevStep}`, undefined);
      setCurrentStep(prevStep);
    }
  };

  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <University onNext={handleNextStep} setData={setData} data={data} />;
      case 2:
        return (
          <AcademicDetails
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
            data={data}
          />
        );
      case 3:
        return (
          <Projects onNext={handleNextStep} onPrevious={handlePreviousStep} setData={setData} data={data} />
        );
      case 4:
        return (
          <FinancialBackground
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
            data={data}
          />
        );

      case 5:
        return (
          <WorkExperience
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
            data={data}
          />
        );
      case 6:
        return (
          <ExtraCurricular
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
            data={data}

          />
        );
      case 7:
        return (
          <CommunityService
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
            setData={setData}
            data={data}

          />
        );
      case 8:
        return (
          <Motivation onNext={handleNextStep} onPrevious={handlePreviousStep} setData={setData} data={data} />
        );
      case 9:
        return (
          <Program onNext={handleNextStep} onPrevious={handlePreviousStep} setData={setData} data={data} />
        );
      case 10:
        return (
          <FutureGoals onPrevious={handlePreviousStep} setData={setData} data={data} />
        );
      default:
        return <University onNext={handleNextStep} setData={setData} data={data} />;
    }
  };

  return <div id='sop-generator'>
    {renderStepComponent()}
  </div>;
};

export default Steps;
