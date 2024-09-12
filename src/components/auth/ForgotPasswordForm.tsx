import React, { useState } from 'react';
import { Formik, Form, Field, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import {
    TextField,
    Grid,
    Box,
    IconButton,
    InputAdornment
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

// Validation schemas
const ForgotPasswordSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
});

const OtpSchema = Yup.object().shape({
    otp: Yup.string().required('Required').length(6, 'OTP must be 6 digits'),
});

const NewPasswordSchema = Yup.object().shape({
    newPassword: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword'), undefined], 'Passwords must match')
        .required('Required'),
});

// Type for component props
interface ForgotPasswordFormProps {
    onBack: () => void;
}

// Form component
const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onBack }) => {
    const [step, setStep] = useState<'email' | 'otp' | 'newPassword'>('email');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Handlers
    const handleEmailSubmit = (values: { email: string }, { setSubmitting }: FormikHelpers<{ email: string }>) => {
        alert(`Forgot password email sent to: ${values.email}`);
        setStep('otp');
        setSubmitting(false);
    };

    const handleOtpSubmit = (values: { otp: string }, { setSubmitting }: FormikHelpers<{ otp: string }>) => {
        alert(`OTP submitted: ${values.otp}`);
        setStep('newPassword');
        setSubmitting(false);
    };

    const handleNewPasswordSubmit = (values: { newPassword: string; confirmPassword: string }, { setSubmitting }: FormikHelpers<{ newPassword: string; confirmPassword: string }>) => {
        alert(`New password set successfully`);
        onBack(); // Go back to sign in form
        setSubmitting(false);
    };

    // Render methods
    const renderEmailForm = () => (
        <Formik
            initialValues={{ email: '' }}
            validationSchema={ForgotPasswordSchema}
            onSubmit={handleEmailSubmit}
        >
            {({ errors, touched, isSubmitting }) => (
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
                                    disabled={isSubmitting}
                                >
                                    Send OTP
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
                                    disabled={isSubmitting}
                                >
                                    Send OTP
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

    const renderOtpForm = () => (
        <Formik
            initialValues={{ otp: '' }}
            validationSchema={OtpSchema}
            onSubmit={handleOtpSubmit}
        >
            {({ errors, touched, isSubmitting }) => (
                <div>
                    <Form className="lg:hidden lg:form-container lg:sign-in-container flex justify-center items-center ">
                        <div className='flex flex-col gap-6 w-[420px] scale-[80%]'>
                            <div className='text-[#525252] flex flex-col gap-3'>
                                <div className='font-bold text-4xl'>Enter OTP</div>
                                <div>Enter the OTP sent to your email</div>
                            </div>
                            <div className='flex flex-col gap-10'>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>OTP</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="otp"
                                        placeholder="Enter 6-digit OTP"
                                        error={Boolean(touched.otp && errors.otp)}
                                        helperText={touched.otp && errors.otp}
                                    />
                                </Grid>
                                <button
                                    className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                    type="submit"
                                    disabled={isSubmitting}
                                >
                                    Verify OTP
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={() => setStep('email')}
                                className='text-[#4479CE] font-semibold text-sm'
                            >
                                Back to Forgot Password
                            </button>
                        </div>
                        <style>{`
                        .MuiFormControl-root.MuiTextField-root{
                            margin-top: 0px;
                        }
                    `}</style>
                    </Form>
                    <Form className="form-container sign-in-container hidden lg:block">
                        <div className='flex flex-col gap-6 w-[420px] scale-[80%]'>
                            <div className='text-[#525252] flex flex-col gap-3'>
                                <div className='font-bold text-4xl'>Enter OTP</div>
                                <div>Enter the OTP sent to your email</div>
                            </div>
                            <div className='flex flex-col gap-10'>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>OTP</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="otp"
                                        placeholder="Enter 6-digit OTP"
                                        error={Boolean(touched.otp && errors.otp)}
                                        helperText={touched.otp && errors.otp}
                                    />
                                </Grid>
                                <button
                                    className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                    type="submit"
                                    disabled={isSubmitting}
                                >
                                    Verify OTP
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={() => setStep('email')}
                                className='text-[#4479CE] font-semibold text-sm'
                            >
                                Back to Forgot Password
                            </button>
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

    const renderNewPasswordForm = () => (
        <Formik
            initialValues={{ newPassword: '', confirmPassword: '' }}
            validationSchema={NewPasswordSchema}
            onSubmit={handleNewPasswordSubmit}
        >
            {({ errors, touched, isSubmitting }) => (
                <div>
                    <Form className="lg:hidden lg:form-container lg:sign-in-container flex justify-center items-center">
                        <div className='flex flex-col gap-6 w-[420px] scale-[80%]'>
                            <div className='text-[#525252] flex flex-col gap-3'>
                                <div className='font-bold text-4xl'>Create New Password</div>
                                <div>Enter your new password</div>
                            </div>
                            <div className='flex flex-col gap-10'>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>New Password</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="newPassword"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter new password"
                                        error={Boolean(touched.newPassword && errors.newPassword)}
                                        helperText={touched.newPassword && errors.newPassword}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        edge="end"
                                                    >
                                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>Confirm Password</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        placeholder="Confirm new password"
                                        error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                                        helperText={touched.confirmPassword && errors.confirmPassword}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                        edge="end"
                                                    >
                                                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <button
                                    className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                    type="submit"
                                    disabled={isSubmitting}
                                >
                                    Reset Password
                                </button>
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
                        </div>
                        <style>{`
                        .MuiFormControl-root.MuiTextField-root{
                            margin-top: 0px;
                        }
                    `}</style>
                    </Form>
                    <Form className="form-container sign-in-container hidden lg:block">
                        <div className='flex flex-col gap-6 w-[420px] scale-[80%]'>
                            <div className='text-[#525252] flex flex-col gap-3'>
                                <div className='font-bold text-4xl'>Create New Password</div>
                                <div>Enter your new password</div>
                            </div>
                            <div className='flex flex-col gap-10'>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>New Password</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="newPassword"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter new password"
                                        error={Boolean(touched.newPassword && errors.newPassword)}
                                        helperText={touched.newPassword && errors.newPassword}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        edge="end"
                                                    >
                                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} className='w-full text-start h-20'>
                                    <label className='mb-1 wow animate__animated animate__fadeInUp text-[#828282]'>Confirm Password</label>
                                    <Field
                                        as={TextField}
                                        fullWidth
                                        margin="normal"
                                        name="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        placeholder="Confirm new password"
                                        error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                                        helperText={touched.confirmPassword && errors.confirmPassword}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                        edge="end"
                                                    >
                                                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <button
                                    className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                    type="submit"
                                    disabled={isSubmitting}
                                >
                                    Reset Password
                                </button>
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

    return (
        <Box sx={{ maxWidth: 400, margin: 'auto', padding: 2 }}>
            {step === 'email' && renderEmailForm()}
            {step === 'otp' && renderOtpForm()}
            {step === 'newPassword' && renderNewPasswordForm()}
        </Box>
    );
}

export default ForgotPasswordForm;
