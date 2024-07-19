import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import {
    TextField,
    Button,
    IconButton,
    InputAdornment,
    Box,
    Typography,
    Container,
    Grid,
    MenuItem,
    Select,
    FormControl,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import GoogleIcon from '../../../public/auth/googleLogo.svg'
import Image from 'next/image';


const SignupSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Required'),
    mobileNumber: Yup.string()
        .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
        .required('Required'),
});
const currencies: Currency[] = [
    { code: 'IN', countryCode: '+91' },
    // Add more currencies as needed
];
function SignUpForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [countryCode, setCountryCode] = React.useState<string>('IN');

    const handleSubmit = (values, { setSubmitting, resetForm }) => {
        alert(`You are sign up with name: ${values.name} email: ${values.email} and password: ${values.password}`);
        setSubmitting(false);
        resetForm();
    };
    const renderMenuItem = (currency: Currency) => (
        <MenuItem key={currency.code} value={currency.code} className='flex'>
            <img
                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                alt={`${currency.countryCode} flag`}
                style={{ marginRight: "10px", width: "24px", height: "24px" }}
            />
            {currency.countryCode}
        </MenuItem>
    );

    return (
        <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Formik
                initialValues={{
                    email: '',
                    password: '',
                    mobileNumber: '',
                }}
                validationSchema={SignupSchema}
                onSubmit={handleSubmit}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="form-container sign-up-container">
                        <div className='flex flex-col gap-6 w-[420px]'>
                            <div className='flex flex-col gap-6'>
                                <div className='text-[#525252] flex flex-col gap-3'>
                                    <div className='font-bold text-4xl'>Sign up to get started</div>
                                    <div>Enter your details to start your dream journey </div>
                                </div>
                                <div className='flex flex-col gap-6'>
                                    <button type='button' className='flex py-3 w-full justify-center items-center gap-3 border border-[#E8E8E8] rounded-md'>
                                        <Image src={GoogleIcon} alt='googleIcon' />
                                        Continue with Google
                                    </button>
                                    <div className='text-[#A1A1A1]'>------------- or Log in with Email ------------- </div>
                                </div>
                            </div>
                            <Grid item xs={12} className='w-full text-start h-20'>
                                <label className='mb-1  wow animate__animated animate__fadeInUp text-[#828282]'>Email</label>
                                <Field
                                    as={TextField}
                                    fullWidth
                                    margin="normal"
                                    name="email"
                                    // label="Email"
                                    placeholder="mail@abc.com"
                                    error={touched.email && errors.email}
                                    helperText={touched.email && errors.email}
                                />
                            </Grid>
                            <Grid item xs={12} className='w-full text-start h-20'>
                                <label className='mb-1  wow animate__animated animate__fadeInUp text-[#828282]'>Password</label>
                                <Field
                                    as={TextField}
                                    fullWidth
                                    margin="normal"
                                    name="password"
                                    // label="Password"
                                    placeholder="Enter Your Password"
                                    type={showPassword ? 'text' : 'password'}
                                    error={touched.password && errors.password}
                                    helperText={touched.password && errors.password}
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
                            <div className="h-20 w-full">
                                <Grid item xs={10} className='text-start w-full'>
                                    <label className='wow animate__animated animate__fadeInUp -mb-4 text-[#828282]'>Mobile number</label>
                                </Grid>
                                <div className='flex gap-2 w-full'>
                                    <Grid item xs={4} className="!pt-0 w-40">
                                        <FormControl fullWidth>
                                            <Select
                                                labelId="country-code-label"
                                                id="outlined-select-currency"
                                                value={countryCode}
                                                onChange={(event) => setCountryCode(event.target.value as string)}
                                            >
                                                {currencies.map(renderMenuItem)}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} className="!pt-0 w-full">
                                        <TextField
                                            required
                                            fullWidth
                                            id="mobile"
                                            name="mobile"
                                            autoComplete="tel"
                                            placeholder='Enter your Mobile Number'
                                        />
                                    </Grid>
                                </div>
                            </div>
                            <button
                                className='py-3 bg-custom-effect text-white w-full rounded-lg font-bold'
                                type="submit"
                                color="primary"
                                disabled={isSubmitting}
                            >
                                Sign Up
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </Box>
    );
}

export default SignUpForm;