'use client'

import React, { useEffect, useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import AcademicDetailsStep from './AcademicDetailsStep';
import LoanTypeStep from './LoanTypeStep';
import CollateralLoanDetailsStep from './CollateralLoanDetailsStep';
import NonCollateralLoanDetailsStep from './NonCollateralLoanDetailsStep';
import YourLoanPriorityStep from './YourLoanPriorityStep';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCreateAcademicDetailMutation, useGetAllLoanDataQuery, useSetCollateralDataMutation, useSetLoanApplicationTypeMutation, useSetNonCollateralDataMutation } from '@/store/api/dashboardApi';
import { ElectricBikeTwoTone } from '@mui/icons-material';

// Validation schemas
const validationSchemaAcademic = Yup.object({
    previousDegreeMarks: Yup.number()
        .required('Required')
        .min(0, 'Marks must be at least 0')
        .max(100, 'Marks cannot exceed 100%'),
    courseType: Yup.string().required('Required'),
    university: Yup.string().required('Required'),
    courseName: Yup.string().required('Required'),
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
    coApplicantEmployment: Yup.boolean().required('Required'),
    coApplicantPhone: Yup.string().required('Required'),
    coApplicantProfession: Yup.string().required('Required'),
    coApplicantPAN: Yup.string().required('Required'),
    coApplicantIncome: Yup.string().required('Required'),
    coApplicantPincode: Yup.string().required('Required'),
});

const validationSchemaNonCollateralLoanDetails = Yup.object({
    coApplicantName: Yup.string().required('Required'),
    coApplicantRelation: Yup.string().required('Required'),
    coApplicantEmployment: Yup.boolean().required('Required'),
    coApplicantPhone: Yup.string().required('Required'),
    coApplicantProfession: Yup.string().required('Required'),
    coApplicantPAN: Yup.string().required('Required'),
    coApplicantIncome: Yup.string().required('Required'),
    coApplicantPincode: Yup.string().required('Required'),
});

const validationSchemaLoanPriority = Yup.object({
    loanAmount: Yup.number().required('Required'),
    approvalTime: Yup.string().required('Required'),
    loanTerm: Yup.string().required('Required'),
    disbursementTime: Yup.string().required('Required'),
});



const MultiStepForm: React.FC = () => {
    const { data, isLoading } = useGetAllLoanDataQuery(null);
    const { acadmicDetails, collateralData, loanData, nonCollateralData } = data || {};
    const navigate = useRouter();
    const searchParams = useSearchParams();
    const step = searchParams.get('step') || '0';
    const loanType = searchParams.get('loanType') || '';
    const [editAcademicDetails, { isLoading: academicDetailsLoading }] = useCreateAcademicDetailMutation();
    const [setLoanType, { isLoading: setLoanTypeLoading }] = useSetLoanApplicationTypeMutation()
    const [setNonCollateralData, { isLoading: setNonCollateralDataLoading }] = useSetNonCollateralDataMutation()
    const [setCollateralData, { isLoading: setCollateralDataLoading }] = useSetCollateralDataMutation()
    // Formik instances
    const academicInitialValues = useMemo(() => {
        const defaultAcademicValues = {
            admissionStatus: 'Waiting for Admission Letter',
            previousDegreeMarks: '',
            previousDegreeName: '',
            courseType: '',
            university: '',
            courseDuration: '',
            courseName: '',
            aptitudeExam: 'Not Taken',
            languageExam: 'Not Taken',
        };
        return acadmicDetails ? acadmicDetails : defaultAcademicValues;
    }, [acadmicDetails]);

    const formikAcademic = useFormik({
        initialValues: academicInitialValues,
        validationSchema: validationSchemaAcademic,
        enableReinitialize: true,
        onSubmit: (values) => {
            editAcademicDetails(values)
                .then((res) => {
                    console.log(res)
                    navigate.push(`?step=1`)
                })
                .catch((err) => console.log(err))
        },
    });

    // Loan Type Initial Values
    const loanTypeInitialValues = useMemo(() => {
        const defaultLoanTypeValues = {
            loanAmount: '',
            loanType: 'Collateral / Secured loan',
        };
        return loanData
            ? {
                loanAmount: loanData?.loanAmount || '',
                loanType: loanData?.loanType === 'collateral'
                    ? 'Collateral / Secured loan'
                    : loanData?.loanType === 'nonCollateral'
                        ? "Non-collateral / Unsecured loan"
                        : loanData?.loanType === 'unSecured'
                            ? 'No collateral & Co-applicant'
                            : '',
            }
            : defaultLoanTypeValues;
    }, [loanData]);

    const formikLoanType = useFormik({
        initialValues: loanTypeInitialValues,
        validationSchema: validationSchemaLoanType,
        enableReinitialize: true,
        onSubmit: (values) => {
            const type = values.loanType == "Collateral / Secured loan" ? 'collateral' : values.loanType == "Non-collateral / Unsecured loan" ? "nonCollateral" : values.loanType == 'No collateral & Co-applicant' ? "unSecured" : ""
            setLoanType({ loanAmount: values.loanAmount, loanType: type })
                .then((res) => {
                    console.log(res)
                    navigate.push(`?step=2&loanType=${values.loanType}`);
                })
                .catch((err) => console.log(err))
        },
    });

    // Collateral Loan Details Initial Values
    const collateralLoanInitialValues = useMemo(() => {
        const defaultCollateralValues = {
            collateralType: '',
            collateralValue: '',
            collateralPincode: '',
            existingLoan: 'No',
            coApplicantName: '',
            coApplicantRelation: '',
            coApplicantEmployment: true,
            coApplicantPhone: '',
            coApplicantProfession: '',
            coApplicantPAN: '',
            coApplicantIncome: '',
            coApplicantPincode: '',
        };
        return collateralData
            ? {
                collateralType: collateralData.colatralType || '',
                collateralValue: collateralData.value?.toString() || '',
                collateralPincode: collateralData.propertyPincode || '',
                existingLoan: collateralData.existingCollateral ? 'Yes' : 'No',
                coApplicantName: collateralData.name || '',
                coApplicantRelation: collateralData.relation || '',
                coApplicantEmployment: collateralData.isSalaried || false,
                coApplicantPhone: collateralData.phoneNumber || '',
                coApplicantProfession: collateralData.profession || '',
                coApplicantPAN: collateralData.panNumber || '',
                coApplicantIncome: collateralData.income?.toString() || '',
                coApplicantPincode: collateralData.pincode || '',
            }
            : defaultCollateralValues;
    }, [collateralData]);

    const formikCollateralLoanDetails = useFormik({
        initialValues: collateralLoanInitialValues,
        validationSchema: validationSchemaCollateralLoanDetails,
        enableReinitialize: true,
        onSubmit: (values) => {
            setCollateralData({
                colatralType: values.collateralType,
                value: values.collateralValue,
                propertyPincode: values.collateralPincode,
                existingCollateral: values.existingLoan === "true",
                name: values.coApplicantName,
                relation: values.coApplicantRelation,
                isSalaried: values.coApplicantEmployment,
                phoneNumber: values.coApplicantPhone,
                profession: values.coApplicantProfession,
                panNumber: values.coApplicantPAN,
                income: values.coApplicantIncome,
                pincode: values.coApplicantPincode

            })
                .then((res) => {
                    console.log(res)
                    navigate.push(`?step=3&loanType=Collateral / Secured loan`)
                })
                .catch((err) => console.log(err))
        },
    });

    // Non-Collateral Loan Details Initial Values
    const nonCollateralLoanInitialValues = useMemo(() => {
        const defaultNonCollateralValues = {
            coApplicantName: '',
            coApplicantRelation: '',
            coApplicantEmployment: true,
            coApplicantPhone: '',
            coApplicantProfession: '',
            coApplicantPAN: '',
            coApplicantIncome: '',
            coApplicantPincode: '',
        };
        return nonCollateralData
            ? {
                coApplicantName: nonCollateralData.name || '',
                coApplicantRelation: nonCollateralData.relation || '',
                coApplicantEmployment: nonCollateralData.isSalaried || true,
                coApplicantPhone: nonCollateralData.phoneNumber || '',
                coApplicantProfession: nonCollateralData.profession || '',
                coApplicantPAN: nonCollateralData.panNumber || '',
                coApplicantIncome: nonCollateralData.income || '',
                coApplicantPincode: nonCollateralData.pincode || '',
            }
            : defaultNonCollateralValues;
    }, [nonCollateralData]);

    const formikNonCollateralLoanDetails = useFormik({
        initialValues: nonCollateralLoanInitialValues,
        validationSchema: validationSchemaNonCollateralLoanDetails,
        enableReinitialize: true,
        onSubmit: (values) => {
            setNonCollateralData({
                name: values.coApplicantName,
                relation: values.coApplicantRelation,
                isSalaried: values.coApplicantEmployment,
                phoneNumber: values.coApplicantPhone,
                profession: values.coApplicantProfession,
                panNumber: values.coApplicantPAN,
                income: values.coApplicantIncome,
                pincode: values.coApplicantPincode,
            })
                .then((res) => {
                    console.log(res)
                    navigate.push(`?step=3&loanType=Non-collateral / Unsecured loan`)
                })
                .catch((err) => console.log(err))
        },
    });

    // Loan Priority Initial Values
    const loanPriorityInitialValues = useMemo(() => {
        const defaultLoanPriorityValues = {
            loanAmount: '',
            approvalTime: '',
            loanTerm: '',
            disbursementTime: '',
        };
        return loanData ? loanData : defaultLoanPriorityValues;
    }, [loanData]);

    const formikLoanPriority = useFormik({
        initialValues: loanPriorityInitialValues,
        validationSchema: validationSchemaLoanPriority,
        enableReinitialize: true,
        onSubmit: () => {
            navigate.push(`?step=4`);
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
    };

    const handleBack = () => {
        const previousStep = parseInt(step) - 1;
        navigate.push(`?step=${previousStep.toString()}&loanType=${loanType}`);
    };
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
