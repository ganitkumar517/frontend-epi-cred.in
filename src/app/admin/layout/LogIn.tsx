'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { Formik, Field, Form } from 'formik'
import * as Yup from 'yup'
import TextField from '@mui/material/TextField'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import FormControlLabel from '@mui/material/FormControlLabel'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import Grid from '@mui/material/Grid'
// import LogoAndTitle from '../../../public/auth/Logo-and-tagline.svg'
// import AgentIcon from '../../../public/auth/Agent.svg'
// import { useLoginMutation } from '../../store/api/authApi'
import { useRouter } from 'next/navigation'
import toast, { Toaster } from 'react-hot-toast'
import { useLoginMutation } from '@/store/api/agentApi'
// import BackGroundGradient from '../../../public/image/background-gradient.svg'
// Yup validation schema
const SignupSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters long')
        .required('Password is required'),
})
interface FormValues {
    email: string;
    password: string;
    rememberMe: boolean;
}
export default function LogIn() {
    const [showPassword, setShowPassword] = useState(false)
    const [login, { isLoading }] = useLoginMutation()
    const router = useRouter()
    const [initialValues, setInitialValues] = useState<FormValues>({
        email: "",
        password: "",
        rememberMe: false,
    });

    useEffect(() => {
        const savedCredentials = localStorage.getItem("rememberedCredentialsAgent");
        if (savedCredentials) {
            const { email, password } = JSON.parse(savedCredentials);
            setInitialValues((prev) => ({ ...prev, email, password }));
        }
    }, []);

    const handleSubmit = (values: any) => {
        login(values)
            .unwrap()
            .then((res) => {
                toast.success('Login Successfully')
                localStorage.setItem('AdminToken', res?.token)
                localStorage.setItem('user', JSON.stringify(res?.admin))
                localStorage.setItem('isAdminLoggedIn', 'true')

                if (values.rememberMe) {
                    const credentials = JSON.stringify({
                        email: values.email,
                        password: values.password,
                    });
                    localStorage.setItem('rememberedCredentialsAgent', credentials);
                } else {
                    localStorage.removeItem('rememberedCredentialsAgent');
                }

                if (typeof window !== 'undefined') {
                    window.location.href = '/admin/leads';
                    // router.push('/admin/leads')
                }
            })
            .catch((err) => {
                toast.error(err?.data?.message)
            })
    }

    return (
        <div className='home-page'>
            <div className='flex items-center justify-center h-full w-full px-4 lg:p-40 absolute top-0 left-0 right-0 bottom-0'>
                {/* <Image src={BackGroundGradient} alt='background-image' className=' md:hidden absolute left-0 right-0 bottom-0 top-0 -z-10 h-screen w-screen' /> */}
                <div className='flex flex-col lg:flex-row items-center justify-between w-full'>
                    <div className='w-full  flex flex-col gap-10 items-center lg:items-center'>
                        {/* Hidden on large screens */}
                        {/* <Image src={LogoAndTitle} alt="logo-and-title" className='lg:hidden h-16 mb-4' /> */}
                        <Formik
                            initialValues={initialValues}
                            enableReinitialize
                            validationSchema={SignupSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className='w-full max-w-md'>
                                    <div className='flex flex-col gap-6'>
                                        <div className='text-center'>
                                            <h2 className='text-lg lg:text-2xl font-bold text-[#525252]'>
                                                WELCOME TO ADMIN DASHBOARD
                                            </h2>
                                        </div>
                                        <Grid item xs={12} className='w-full'>
                                            <label className='text-[#828282] mb-2 font-bold'>UserName/Email</label>
                                            <Field
                                                as={TextField}
                                                fullWidth
                                                name='email'
                                                placeholder='mail@abc.com'
                                                error={touched.email && Boolean(errors.email)}
                                                helperText={touched.email && errors.email}
                                            />
                                        </Grid>
                                        <Grid item xs={12} className='w-full'>
                                            <label className='text-[#828282] mb-2 font-bold'>Password</label>
                                            <Field
                                                as={TextField}
                                                fullWidth
                                                name='password'
                                                placeholder='Enter Your Password'
                                                type={showPassword ? 'text' : 'password'}
                                                error={touched.password && Boolean(errors.password)}
                                                helperText={touched.password && errors.password}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position='end'>
                                                            <IconButton
                                                                onClick={() => setShowPassword(!showPassword)}
                                                            >
                                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <div className='flex justify-between items-center text-xs text-[#828282]'>
                                            <FormControlLabel
                                                control={
                                                    <Field as={Checkbox} name='rememberMe' color='primary' />
                                                }
                                                label='Remember me'
                                            />
                                        </div>
                                        <button
                                            className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                            type='submit'
                                            disabled={isSubmitting}
                                        >
                                            {isLoading ? 'Loading...' : 'LOG IN'}
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                    <div className='hidden lg:flex flex-col justify-between items-center h-full'>
                        {/* <Image src={LogoAndTitle} alt='logo-and-title' className='h-24' /> */}
                        {/* <Image src={AgentIcon} alt='agent-icon' className='w-[450px] h-[300px]' /> */}
                    </div>
                </div>
            </div>
        </div>
    )
}
