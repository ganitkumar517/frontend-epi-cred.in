import { useCreatePasswordMutation } from '@/store/api/authApi';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Box, Grid, IconButton, InputAdornment, TextField } from '@mui/material';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';

const NewPasswordSchema = Yup.object().shape({
    newPassword: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword'), undefined], 'Passwords must match')
        .required('Required'),
});

interface ForgotPasswordFormProps {
    onBack: () => void;
}
const createPassword: React.FC<ForgotPasswordFormProps> = ({ onBack }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [createPassword, { isLoading }] = useCreatePasswordMutation()
    const searchParams = useSearchParams();
    const token = searchParams.get('token');
    const router = useRouter()
    const handleNewPasswordSubmit = (values: any) => {
        createPassword({ password: values.newPassword, confirmPassword: values.confirmPassword, token: token }).unwrap()
            .then((res) => {
                toast.success(res?.message)
                console.log(res, "this is res")
                router.push('/auth')
            }).catch((err) => {
                console.log(err, "this is err")
                toast.error(err?.data?.message)
            })
    };

    return (
        <Box sx={{ maxWidth: 400, margin: "auto", padding: 2 }}>
            <Formik
                initialValues={{ newPassword: '', confirmPassword: '' }}
                validationSchema={NewPasswordSchema}
                onSubmit={handleNewPasswordSubmit}
            >
                {({ errors, touched }) => (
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
                                        disabled={isLoading}
                                    >
                                        Reset Password
                                    </button>
                                    <div>
                                        <span className='text-sm text-[#828282]'>Remember your password? </span>
                                        <button
                                            type="button"
                                            onClick={() => router.push('/auth?login=true')}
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
                                        disabled={isLoading}
                                    >
                                        Reset Password
                                    </button>
                                    <div>
                                        <span className='text-sm text-[#828282]'>Remember your password? </span>
                                        <button
                                            type="button"
                                            onClick={() => router.push('/auth?login=true')}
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
        </Box>
    )
}

export default createPassword;
