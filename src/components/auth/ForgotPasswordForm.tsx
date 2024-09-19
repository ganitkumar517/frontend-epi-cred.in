import React, { useState } from 'react';
import { Formik, Form, Field, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import {
    TextField,
    Grid,
    Box
} from '@mui/material';
import { useForgotPasswordMutation } from '@/store/api/authApi';
import toast from "react-hot-toast";
import CheckIcon from '../../../public/auth/check-icon.svg';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
// Validation schemas
const ForgotPasswordSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
});
const OtpSchema = Yup.object().shape({
    otp: Yup.string().required('Required').length(6, 'OTP must be 6 digits'),
});


// Type for component props
interface ForgotPasswordFormProps {
    onBack: () => void;
}

// Form component
const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onBack }) => {
    const [step, setStep] = useState<'email' | 'openMail' | 'newPassword'>('email');
    const [forgotPassword, { isLoading }] = useForgotPasswordMutation()
    const router = useRouter()
    // Handlers
    const handleEmailSubmit = (values: any) => {
        forgotPassword(values)
            .then((res: any) => {
                toast.success(res.data.message)
                setStep('openMail');
            })
            .catch((err: any) => {
                toast.error(err.data.message);
            })
    };


    // Render methods
    const renderEmailForm = () => (
        <Formik
            initialValues={{ email: '' }}
            validationSchema={ForgotPasswordSchema}
            onSubmit={handleEmailSubmit}
        >
            {({ errors, touched }) => (
                <div>
                    <Form className="lg:hidden lg:form-container lg:sign-in-container flex justify-center items-center ">
                        <div className='flex flex-col gap-6 w-[420px] scale-[80%]'>
                            <div className='text-[#525252] flex flex-col gap-3'>
                                <div className='font-bold text-4xl'>Forgot Password</div>
                                <div>Enter your email to reset your password</div>
                            </div>
                            <div className='flex flex-col gap-14'>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>Email</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="email"
                                        placeholder="mail@abc.com"
                                        error={Boolean(touched.email && errors.email)}
                                        helperText={touched.email && errors.email}
                                    />
                                </Grid>
                                <button
                                    className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                    type="submit"
                                    disabled={isLoading}
                                >
                                    {!isLoading ? <>Submit</> : <>...loading</>}
                                </button>
                            </div>
                            <div>
                                <span className='text-sm text-[#828282]'>Remember your password? </span>
                                <button
                                    type="button"
                                    onClick={onBack}
                                    className='text-[#4479CE] font-semibold text-sm'
                                >
                                    Sign In
                                </button>
                            </div>
                        </div>
                        <style>{`
                        .MuiFormControl-root.MuiTextField-root{
                            margin-top: 0px;
                        }
                    `}</style>
                    </Form>
                    <Form className="form-container sign-in-container hidden lg:block ">
                        <div className='flex flex-col gap-6 w-[420px] scale-[80%]'>
                            <div className='text-[#525252] flex flex-col gap-3'>
                                <div className='font-bold text-4xl'>Forgot Password</div>
                                <div>Enter your email to reset your password</div>
                            </div>
                            <div className='flex flex-col gap-14'>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>Email</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="email"
                                        placeholder="mail@abc.com"
                                        error={Boolean(touched.email && errors.email)}
                                        helperText={touched.email && errors.email}
                                    />
                                </Grid>
                                <button
                                    className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                    type="submit"
                                    disabled={isLoading}
                                >
                                    {!isLoading ? <>Submit</> : <>...loading</>}
                                </button>
                            </div>
                            <div>
                                <span className='text-sm text-[#828282]'>Remember your password? </span>
                                <button
                                    type="button"
                                    onClick={onBack}
                                    className='text-[#4479CE] font-semibold text-sm'
                                >
                                    Sign In
                                </button>
                            </div>
                        </div>
                        <style>{`
                        .MuiFormControl-root.MuiTextField-root{
                            margin-top: 0px;
                        }
                    `}</style>
                    </Form>
                </div>
            )}
        </Formik>
    );

    const renderOpenMail = () => (
        <Formik
            initialValues={{ otp: '' }}
            validationSchema={OtpSchema}
            onSubmit={(values, { setSubmitting }) => {
                setSubmitting(false);
            }}        >
            <div>
                <Form className="lg:hidden lg:form-container lg:sign-in-container flex justify-center items-center">
                    <div className='flex flex-col items-center justify-center gap-10 w-[420px] scale-[80%]'>
                        <div className='text-[#525252] flex flex-col text-center items-center gap-6'>
                            <Image src={CheckIcon} alt='check-icon' />
                            <div className='font-bold text-4xl'>Reset link has been sent to your entered email</div>
                            <div>Click on the below button to open your inbox </div>
                        </div>
                        <div className='flex flex-col gap-10'>
                            <button
                                className='py-3 bg-custom-effect text-white w-[420px] rounded-lg font-bold'
                                type="submit"
                                onClick={() => router.push('https://mail.google.com/mail')}
                            >
                                Open Email
                            </button>
                        </div>
                    </div>
                </Form>
                <Form className="form-container sign-in-container hidden lg:block">
                    <div className='flex flex-col items-center justify-center gap-10 w-[420px] scale-[80%]'>
                        <div className='text-[#525252] flex flex-col text-center items-center gap-3'>
                            <Image src={CheckIcon} alt='check-icon' />
                            <div className='font-bold text-4xl'>Reset link has been sent to your entered email</div>
                            <div>Click on the below button to open your inbox </div>
                        </div>
                        <div className='flex flex-col gap-10'>
                            <button
                                className='py-3 bg-custom-effect text-white w-[420px] rounded-lg font-bold'
                                type="submit"
                                onClick={() => router.push('https://mail.google.com/mail')}
                            >
                                Open Email
                            </button>
                        </div>
                    </div>
                </Form>
            </div>
        </Formik>
    );

    return (
        <Box sx={{ maxWidth: 400, margin: 'auto', padding: 2 }}>
            {step === 'email' && renderEmailForm()}
            {step === 'openMail' && renderOpenMail()}
        </Box>
    );
}

export default ForgotPasswordForm;
