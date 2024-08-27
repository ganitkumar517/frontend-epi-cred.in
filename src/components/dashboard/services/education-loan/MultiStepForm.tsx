'use client'

import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import AcademicDetailsStep from './AcademicDetailsStep';
import LoanTypeStep from './LoanTypeStep';
import CollateralLoanDetailsStep from './CollateralLoanDetailsStep';
import NonCollateralLoanDetailsStep from './NonCollateralLoanDetailsStep';
import YourLoanPriorityStep from './YourLoanPriorityStep';
import { useRouter, useSearchParams } from 'next/navigation';

// Validation schemas
const validationSchemaAcademic = Yup.object({
    previousDegreeMarks: Yup.number()
        .required('Required')
        .min(0, 'Marks must be at least 0')
        .max(100, 'Marks cannot exceed 100%'),
    courseType: Yup.string().required('Required'),
    university: Yup.string().required('Required'),
    courseSpecialization: Yup.string().required('Required'),
    languageExam: Yup.string().required('Required'),
    aptitudeExam: Yup.string().required('Required'),
    admissionStatus: Yup.string().required('Required'),
    courseDuration: Yup.number().required('Required')
        .min(0, 'Marks must be at least 0 years')
        .max(5, 'Marks cannot exceed 5 year'),
});

const validationSchemaLoanType = Yup.object({
    loanAmount: Yup.number().required('Required'),
    loanType: Yup.string().required('Required'),
});

const validationSchemaCollateralLoanDetails = Yup.object({
    collateralType: Yup.string().required('Required'),
    collateralValue: Yup.number().required('Required'),
    collateralPincode: Yup.number().required('Required'),
    existingLoan: Yup.string().required('Required'),
    coApplicantName: Yup.string().required('Required'),
    coApplicantRelation: Yup.string().required('Required'),
    coApplicantEmployment: Yup.string().required('Required'),
    coApplicantPhone: Yup.string().required('Required'),
    coApplicantProfession: Yup.string().required('Required'),
    coApplicantPAN: Yup.string().required('Required'),
    coApplicantIncome: Yup.number().required('Required'),
    coApplicantPincode: Yup.number().required('Required'),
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
    const navigate = useRouter();
    const searchParams = useSearchParams();
    const step = searchParams.get('step') || '0';
    const loanType = searchParams.get('loanType') || '';

    // Formik instances
    const formikAcademic = useFormik({
        initialValues: {
            previousDegreeMarks: '',
            courseType: '',
            university: '',
            courseSpecialization: '',
            languageExam: 'Not Taken',
            aptitudeExam: 'Not Taken',
            admissionStatus: 'Waiting for Admission Letter',
            courseDuration: '',
        },
        validationSchema: validationSchemaAcademic,
        onSubmit: () => navigate.push(`?step=1`),
    });

    const formikLoanType = useFormik({
        initialValues: {
            loanAmount: '',
            loanType: 'Collateral / Secured loan',
        },
        validationSchema: validationSchemaLoanType,
        onSubmit: (values) => {
            navigate.push(`?step=2&loanType=${values.loanType}`);
        },
    });

    const formikCollateralLoanDetails = useFormik({
        initialValues: {
            collateralType: '',
            collateralValue: '',
            collateralPincode: '',
            existingLoan: 'No',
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
        onSubmit: () => navigate.push(`?step=3&loanType=Collateral / Secured loan`),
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
        onSubmit: () => navigate.push(`?step=3&loanType=Non-collateral / Unsecured loan`),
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
            navigate.push(`?step=4`)
            console.log('Form submitted');
        },
    });

    const handleNext = () => {
        if (step === '0' && formikAcademic.isValid) {
            formikAcademic.submitForm();
        }
        if (step === '1' && formikLoanType.isValid) {
            formikLoanType.submitForm();
        }
        if (step === '2' && loanType === 'Collateral / Secured loan') {
            if (formikCollateralLoanDetails.isValid) {
                formikCollateralLoanDetails.submitForm();
            }
        }
        if (step === '2' && loanType === 'Non-collateral / Unsecured loan') {
            if (formikNonCollateralLoanDetails.isValid) {
                formikNonCollateralLoanDetails.submitForm();
            }
        }
        if (step === '3' && formikLoanPriority.isValid) {
            formikLoanPriority.submitForm();
        }
    };

    const handleBack = () => {
        const previousStep = parseInt(step) - 1;
        navigate.push(`?step=${previousStep.toString()}&loanType=${loanType}`);
    };
    console.log(loanType, "this is data")
    return (
        <div className='detailForm'>
            {step !== "4" &&
                <div className='py-16'>
                    <div>
                        <span className=' text-4xl font-bold text-[#3A3A3A] mr-8'>{step === "0" ? <>Academic Details</> : step === "1" ? <>Loan Types</> : step === '2' && loanType === 'Collateral / Secured loan' ? <>Collateral loan details</> : step === '2' && loanType === 'Non-collateral / Unsecured loan' ? <>Non-collateral loan details</> : step === '3' ? <>Your loan priority</> : <></>}</span>
                        <span className='text-2xl text-secondary-50'><span className='text-secondary-75'>Step{+step + 1} </span> of {step === "0" || step === "1" ? <>Step2</> : <>Step4</>}</span>
                    </div>
                </div>
            }
            {step === '0' && <AcademicDetailsStep formik={formikAcademic} handleNext={handleNext} />}
            {step === '1' && <LoanTypeStep formik={formikLoanType} handleNext={handleNext} handleBack={handleBack} />}
            {step === '2' && loanType === 'Collateral / Secured loan' && (
                <>
                    <CollateralLoanDetailsStep formik={formikCollateralLoanDetails} handleNext={handleNext} handleBack={handleBack} />
                </>
            )}
            {step === '2' && loanType === 'Non-collateral / Unsecured loan' && (
                <>
                    <NonCollateralLoanDetailsStep formik={formikNonCollateralLoanDetails} handleNext={handleNext} handleBack={handleBack} />
                </>
            )}
            {step === '3' && (
                <YourLoanPriorityStep formik={formikLoanPriority} handleBack={handleBack} />
            )}
            {step === '4' && (
                <div>
                    <p>Application Submitted</p>
                </div>
            )}
            <style>{`
                .MuiButtonBase-root.MuiMenuItem-root {
                    font-family: Sarabun, sans-serif !important;
                }
                .detailForm label {
                    color: #969696;
                    font-weight: 600;
              }

                .detailForm .MuiOutlinedInput-root .MuiInputBase-input {
                    color: #4479CE !important;
                    height: 15px !important;
                    min-height: 0px;
                    display: flex;
                    align-items: center;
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
