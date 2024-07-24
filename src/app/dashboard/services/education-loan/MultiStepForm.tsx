'use client'

import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import AcademicDetailsStep from './AcademicDetailsStep';
import LoanTypeStep from './LoanTypeStep';
import CollateralLoanDetailsStep from './CollateralLoanDetailsStep';
import NonCollateralLoanDetailsStep from './NonCollateralLoanDetailsStep';
import YourLoanPriorityStep from './YourLoanPriorityStep';

// Validation schemas
const validationSchemaAcademic = Yup.object({
    previousDegreeMarks: Yup.number().required('Required'),
    courseType: Yup.string().required('Required'),
    university: Yup.string().required('Required'),
    courseSpecialization: Yup.string().required('Required'),
    languageExam: Yup.string().required('Required'),
    aptitudeExam: Yup.string().required('Required'),
    admissionStatus: Yup.string().required('Required'),
    courseDuration: Yup.number().required('Required'),
});

const validationSchemaLoanType = Yup.object({
    loanAmount: Yup.number().required('Required'),
    loanType: Yup.string().required('Required'),
});

const validationSchemaCollateralLoanDetails = Yup.object({
    collateralType: Yup.string().required('Required'),
    collateralValue: Yup.number().required('Required'),
    collateralPincode: Yup.string().required('Required'),
    existingLoan: Yup.string().required('Required'),
    coApplicantName: Yup.string().required('Required'),
    coApplicantRelation: Yup.string().required('Required'),
    coApplicantEmployment: Yup.string().required('Required'),
    coApplicantPhone: Yup.string().required('Required'),
    coApplicantProfession: Yup.string().required('Required'),
    coApplicantPAN: Yup.string().required('Required'),
    coApplicantIncome: Yup.number().required('Required'),
    coApplicantPincode: Yup.string().required('Required'),
});

const validationSchemaNonCollateralLoanDetails = Yup.object({
    coApplicantName: Yup.string().required('Required'),
    coApplicantRelation: Yup.string().required('Required'),
    coApplicantEmployment: Yup.string().required('Required'),
    coApplicantPhone: Yup.string().required('Required'),
    coApplicantProfession: Yup.string().required('Required'),
    coApplicantPAN: Yup.string().required('Required'),
    coApplicantIncome: Yup.number().required('Required'),
    coApplicantPincode: Yup.string().required('Required'),
});

const validationSchemaLoanPriority = Yup.object({
    loanAmount: Yup.number().required('Required'),
    approvalTime: Yup.string().required('Required'),
    loanTerm: Yup.string().required('Required'),
    disbursementTime: Yup.string().required('Required'),
});

const MultiStepForm: React.FC = () => {
    const [step, setStep] = useState(0);
    const [loanType, setLoanType] = useState<string>('');

    // Formik instances
    const formikAcademic = useFormik({
        initialValues: {
            previousDegreeMarks: '',
            courseType: '',
            university: '',
            courseSpecialization: '',
            languageExam: 'Not Taken',
            aptitudeExam: 'Not Taken',
            admissionStatus: 'Waiting for the offer letter',
            courseDuration: '',
        },
        validationSchema: validationSchemaAcademic,
        onSubmit: () => setStep(1),
    });

    const formikLoanType = useFormik({
        initialValues: {
            loanAmount: '',
            loanType: '',
        },
        validationSchema: validationSchemaLoanType,
        onSubmit: (values) => {
            setLoanType(values.loanType);
            setStep(2);
        },
    });

    const formikCollateralLoanDetails = useFormik({
        initialValues: {
            collateralType: '',
            collateralValue: '',
            collateralPincode: '',
            existingLoan: '',
            coApplicantName: '',
            coApplicantRelation: '',
            coApplicantEmployment: '',
            coApplicantPhone: '',
            coApplicantProfession: '',
            coApplicantPAN: '',
            coApplicantIncome: '',
            coApplicantPincode: '',
        },
        validationSchema: validationSchemaCollateralLoanDetails,
        onSubmit: () => setStep(3),
    });

    const formikNonCollateralLoanDetails = useFormik({
        initialValues: {
            coApplicantName: '',
            coApplicantRelation: '',
            coApplicantEmployment: '',
            coApplicantPhone: '',
            coApplicantProfession: '',
            coApplicantPAN: '',
            coApplicantIncome: '',
            coApplicantPincode: '',
        },
        validationSchema: validationSchemaNonCollateralLoanDetails,
        onSubmit: () => setStep(3),
    });

    const formikLoanPriority = useFormik({
        initialValues: {
            loanAmount: '',
            approvalTime: '',
            loanTerm: '',
            disbursementTime: '',
        },
        validationSchema: validationSchemaLoanPriority,
        onSubmit: () => {
            // Handle final form submission
            console.log('Form submitted');
        },
    });

    const handleNext = () => {
        if (step === 0 && formikAcademic.isValid) {
            formikAcademic.submitForm();
        }
        if (step === 1 && formikLoanType.isValid) {
            formikLoanType.submitForm();
        }
        if (step === 2 && loanType === 'Collateral / Secured loan' && formikCollateralLoanDetails.isValid) {
            formikCollateralLoanDetails.submitForm();
        }
        if (step === 2 && loanType === 'Non-collateral / Unsecured loan' && formikNonCollateralLoanDetails.isValid) {
            formikNonCollateralLoanDetails.submitForm();
        }
        if (step === 3 && formikLoanPriority.isValid) {
            formikLoanPriority.submitForm();
        }
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    return (
        <div className='detailForm'>
            {step === 0 && <AcademicDetailsStep formik={formikAcademic} handleNext={handleNext} />}
            {step === 1 && <LoanTypeStep formik={formikLoanType} handleNext={handleNext} handleBack={handleBack} />}
            {step === 2 && loanType === 'Collateral / Secured loan' && (
                <>
                    <CollateralLoanDetailsStep formik={formikCollateralLoanDetails} handleNext={handleNext} handleBack={handleBack} />
                    <YourLoanPriorityStep formik={formikLoanPriority} handleBack={handleBack} />
                </>
            )}
            {step === 2 && loanType === 'Non-collateral / Unsecured loan' && (
                <>
                    <NonCollateralLoanDetailsStep formik={formikNonCollateralLoanDetails} handleNext={handleNext} handleBack={handleBack} />
                    <YourLoanPriorityStep formik={formikLoanPriority} handleBack={handleBack} />
                </>
            )}
            {step === 2 && loanType === 'No collateral & Co-applicant' && (
                <div>
                    <p>Application Submitted</p>
                </div>
            )}
            <style>{`
                .detailForm label {
                    color: #969696;
              }

                .detailForm .MuiOutlinedInput-root .MuiInputBase-input {
                    color: #4479CE !important;
              }
                .detailForm .MuiInputBase-input::placeholder {
                    color: #969696 !important;
              }

                .detailForm .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline {
                border: none;
                box-shadow: 2px 2px 2px 0px #DA00FF1A, -1px -1px 2px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
               }

                .detailForm .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
                border: "1px solid #DA00FF";
                box-shadow: 2px 2px 4px 0px #DA00FF1A, -1px -1px 4px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
                }

                .detailForm .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
                border: "1px solid #DA00FF";
                box-shadow: 2px 2px 4px 0px #DA00FF1A, -1px -1px 4px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
               }

            `}</style>
        </div>
    );
};

export default MultiStepForm;
