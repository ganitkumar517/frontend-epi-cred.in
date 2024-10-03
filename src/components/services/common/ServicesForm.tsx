'use client';
import React from 'react';
import {
    Box,
    MenuItem,
    TextField,
    Select,
    FormControl,
    Grid
} from '@mui/material';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

interface Currency {
    code: string;
    countryCode: string;
}

const currencies: Currency[] = [
    { code: 'IN', countryCode: '+91' },
    // Add more currencies as needed
];

// Validation schema using Yup
const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    mobile: Yup.string().required('Mobile number is required').min(10, 'Invalid mobile number'),
    countryCode: Yup.string().required('Country code is required'),
});

const ServicesForm: React.FC = () => {
    const initialValues = {
        name: '',
        email: '',
        countryCode: 'IN',
        mobile: ''
    };

    const handleSubmit = (values: any) => {
        const whatsappMessage = `https://wa.me/919877889609?text=Name:%20${encodeURIComponent(values.name)}%0AEmail:%20${encodeURIComponent(values.email)}%0AMobile:%20${encodeURIComponent(values.countryCode + "-" + values.mobile)}`;

        window.location.href = whatsappMessage;
    };

    const renderMenuItem = (currency: Currency) => (
        <MenuItem key={currency.code} value={currency.code} >
            <div className='flex'>

            <img
                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                alt={`${currency.countryCode} flag`}
                className='lg:mr-2.5 mr-1'
                style={{ width: "24px", height: "24px" }}
            />
            {currency.countryCode}
            </div>
        </MenuItem>
    );

    return (
        <div className='max-w-[514px] p-10 bg-white lg:rounded-xl lg:shadow-lg xl:rounded-xl xl:shadow-lg xl:border xl:border-[#E6E6E6] lg:border lg:border-[#E6E6E6] lg:style-[box-shadow: 0px 4px 16px 0px #0000001F;] xl:style-[box-shadow: 0px 4px 16px 0px #0000001F;]'>
            <div className='text-center text-3xl  wow animate__animated animate__fadeInUp'>
                <span className='font-bold text-2xl lg:text-4xl relative text-[#3A3A3A]'>
                    Book a live counselling session, for
                    <span className='text-gradient ml-2'>Free !</span>
                </span>
            </div>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ values, handleChange, setFieldValue }) => (
                    <Form>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <label className='mb-1 wow animate__animated animate__fadeInUp'>Name</label>
                                <Field
                                    name="name"
                                    as={TextField}
                                    fullWidth
                                    placeholder='Enter your Name'
                                    error={Boolean(ErrorMessage)}
                                    helperText={<ErrorMessage name="name" />}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <label className='mb-1 wow animate__animated animate__fadeInUp'>Email</label>
                                <Field
                                    name="email"
                                    as={TextField}
                                    fullWidth
                                    placeholder='Enter your Email'
                                    error={Boolean(ErrorMessage)}
                                    helperText={<ErrorMessage name="email" />}
                                />
                            </Grid>

                            <Grid item xs={10}>
                                <label className='wow animate__animated animate__fadeInUp -mb-4'>Mobile number</label>
                            </Grid>

                            <Grid item xs={4} className="!pt-0">
                                <FormControl fullWidth>
                                    <Select
                                        labelId="country-code-label"
                                        name="countryCode"
                                        value={values.countryCode}
                                        onChange={handleChange}
                                    >
                                        {currencies.map(renderMenuItem)}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={8} className="!pt-0">
                                <Field
                                    name="mobile"
                                    as={TextField}
                                    fullWidth
                                    placeholder='Enter your Mobile Number'
                                    error={Boolean(ErrorMessage)}
                                    helperText={<ErrorMessage name="mobile" />}
                                />
                            </Grid>
                        </Grid>

                        <div className='mt-4 text-xs font-sarabun'>
                            An OTP will be sent to this number for verification.
                        </div>

                        <Box className='mt-16 text-center'>
                            <div className="text-xs font-sarabun">
                                By continuing, I have read Epicred’s <span className="text-[#3A71FF]">terms</span> and <span className='text-[#3A71FF]'>privacy policy.</span>
                            </div>

                            <Box className='flex gap-4 justify-center wow animate__animated animate__fadeInUp'>
                                <button type="submit" className="bg-custom-effect hover:scale-105 transition-custom py-3 px-8 w-60 rounded-lg text-white my-2 font-bold">
                                    Continue Booking
                                </button>
                            </Box>

                            <Box className="xl:mt-14 lg:mt-14 mt-10 wow animate__animated animate__fadeInUp">
                                <div className='text-xs font-sarabun'>
                                    Already have an account? <span className='text-[#0099FF]'>Click here</span>
                                </div>
                            </Box>
                        </Box>
                    </Form>
                )}
            </Formik>
        </div >
    );
}

export default ServicesForm;
