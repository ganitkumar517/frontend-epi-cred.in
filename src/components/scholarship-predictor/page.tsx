'use client'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import AcademicInformation from '@/components/scholarship-predictor/AcademicInformation'
import Awards from '@/components/scholarship-predictor/Awards'
import Banner from '@/components/scholarship-predictor/Banner'
import ExtraCurricular from '@/components/scholarship-predictor/ExtraCurricular'
import FinancialInformation from '@/components/scholarship-predictor/FinancialInformation'
import GeneralInformation from '@/components/scholarship-predictor/GeneralInformation'
import SkillsInput from '@/components/scholarship-predictor/Skills'
import React, { useState } from 'react'
import { useFormik } from 'formik';
import { useScholarshipPredictorMutation } from '@/store/api/toolsApi'
import * as Yup from 'yup';
import ShowResult from './ShowResult'

const page = () => {
    const [scholarshipPredictor, { isLoading }] = useScholarshipPredictorMutation();
    const [resultFetched, setResultFetched] = useState(false)
    const [scholarshipData, setScholarshipData] = useState([])

    // Define validation schema with Yup
    const validationSchema = Yup.object({
        fullName: Yup.string().required('Full Name is required'),
        mobileNumber: Yup.string()
            .required('Mobile Number is required')
            .matches(/^\d{10}$/, 'Mobile Number must be 10 digits'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        targetYear: Yup.string().required('Target Year is required'),
        targetCourse: Yup.string().required('Target Course is required'),
        gender: Yup.string().required('Gender is required'),
        targetCountry: Yup.string().required('Target Country is required'),
        scholarship: Yup.string().required('Please specify if you need a scholarship'),
        highestEducation: Yup.string().required('Required'),
        courses: Yup.string().required('Required'),
        gpa: Yup.number().min(1).max(4).required('Required'),
        gre: Yup.number().min(0).max(340),
        sat: Yup.number().min(0).max(1600),
        gmat: Yup.number().min(0).max(800),
        act: Yup.number().min(0).max(36),
        classRank: Yup.number().required('Required'),
        classStrength: Yup.number().required('Required'),
        income: Yup.number()
            .min(100000, 'Income must be at least 1 L')
            .max(100000000, 'Income must be less than 10 Cr')
            .required('Family income is required'),
        dependentsInCollege: Yup.number()
            .required('Dependents in college is required'),
        dependents: Yup.number()
            .required('Dependents is required'),
    });

    // Initialize formik
    const formik = useFormik({
        initialValues: {
            fullName: '',
            mobileNumber: '',
            email: '',
            targetYear: '',
            targetCourse: '',
            gender: '',
            targetCountry: '',
            scholarship: '',
            highestEducation: '',
            courses: '',
            gpa: 1,
            gre: 0,
            sat: 0,
            gmat: 0,
            act: 0,
            classRank: '',
            classStrength: '',
            income: 100000,
            dependentsInCollege: '',
            dependents: '',
        },
        validationSchema,
        onSubmit: (values) => {
            scholarshipPredictor({ data: values }).then((res) => {
                setScholarshipData(res?.data?.data);
                setResultFetched(true);
            })
        },
    });


    return (
        <div>
            <Nav>
                <Banner />
                {resultFetched ?
                    (<div>
                        <ShowResult data={scholarshipData} />
                    </div>) :
                    (<div> <form onSubmit={formik.handleSubmit}>
                        <GeneralInformation formik={formik} />
                        <AcademicInformation formik={formik} />
                        <FinancialInformation formik={formik} />
                        <ExtraCurricular formik={formik} />
                        <SkillsInput formik={formik} />
                        <Awards formik={formik} />
                        <div>
                            <div className="flex justify-between px-72 py-20">
                                <button className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom">
                                    <div className="text-gradient">Reset</div>
                                </button>
                                <button type='submit' className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom">
                                    Calculate
                                </button>
                            </div>
                        </div>
                    </form></div>)}

                <Footer />
            </Nav>
        </div>
    )
}

export default page
