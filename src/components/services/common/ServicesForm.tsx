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
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';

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
    number: Yup.string().required('Mobile number is required').min(10, 'Invalid mobile number'),
    countryCode: Yup.string().required('Country code is required'),
});
interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

interface ServicesFormProps {
    handleSubmitToggle: (values: FormValues) => void;
    title: string;
    isLoading: boolean;
}

const ServicesForm: React.FC<ServicesFormProps> = ({ handleSubmitToggle, title, isLoading }) => {
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            countryCode: '+91',
            number: ''
        },
        validationSchema,
        onSubmit: (values) => handleSubmitToggle(values),
    });

    const router = useRouter();
    const navigateTo = (item: string): void => {
        const path = `/${item.split(' ').join('-').toLowerCase()}`;
        router.push(path);
    };

    const renderMenuItem = (currency: Currency) => (
        <MenuItem key={currency.countryCode} value={currency.countryCode}>
            <div className="flex">
                <img
                    src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                    alt={`${currency.countryCode} flag`}
                    className='mr-0.5 sm:mr-4 xs:mr-1.5 lg:mr-1.5 xl:mr-4  w-6 h-6'
                />
                {currency.countryCode}
            </div>
        </MenuItem>
    );

    return (
        <div className='max-w-[514px] sm:p-10 lg:p-6 xl:p-10 p-2 bg-white lg:rounded-xl lg:shadow-lg xl:rounded-xl xl:shadow-lg xl:border xl:border-[#E6E6E6] lg:border lg:border-[#E6E6E6]'>
            <div className='text-center text-3xl'>
                <span className='font-bold text-2xl lg:text-3xl relative text-[#3A3A3A]'>
                    Fill this form to apply for
                    <span className='text-gradient ml-2'>{title}</span>
                </span>
            </div>
            <form onSubmit={formik.handleSubmit} className='pt-10'>
                <Grid container spacing={2}>
                    <Grid item xs={12} sx={{ height: '96px' }}>
                        <label className='mb-1'>Name</label>
                        <TextField
                            fullWidth
                            id="name"
                            name="name"
                            placeholder='Enter your Name'
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            error={formik.touched.name && Boolean(formik.errors.name)}
                            helperText={formik.touched.name && formik.errors.name}
                        />
                    </Grid>

                    <Grid item xs={12} sx={{ height: '96px' }}>
                        <label className='mb-1'>Email</label>
                        <TextField
                            fullWidth
                            id="email"
                            name="email"
                            placeholder='Enter your Email'
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                        />
                    </Grid>
                    <Grid item xs={10}>
                        <label className='mb-4'>Mobile number</label>
                    </Grid>

                    <Grid item xs={4} className="!pt-0 h-24">
                        <FormControl fullWidth>
                            <label id="country-code-label" className='hidden'>Country Code</label>
                            <Select
                                labelId="country-code-label"
                                id="countryCode"
                                name="countryCode"
                                value={formik.values.countryCode}
                                onChange={formik.handleChange}
                            >
                                {currencies.map(renderMenuItem)}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={8} className="!pt-0 h-24">
                        <TextField
                            fullWidth
                            id="number"
                            name="number"
                            placeholder='Enter your Mobile Number'
                            value={formik.values.number}
                            onChange={formik.handleChange}
                            error={formik.touched.number && Boolean(formik.errors.number)}
                            helperText={formik.touched.number && formik.errors.number}
                        />
                    </Grid>
                </Grid>

                <Box className='mt-10 text-center'>
                    <div className="text-xs">
                        By continuing, I have read Epicred’s <span className="text-[#1A54FF]">terms</span> and <span className='text-[#1A54FF]' onClick={() => navigateTo('privacy policy')}>privacy policy.</span>
                    </div>

                    <Box className='flex gap-4 justify-center'>
                        <button disabled={isLoading} type="submit" className="bg-custom-effect hover:scale-105 transition-custom py-3 px-8 w-60 rounded-lg text-white my-2 font-bold">
                            {isLoading ? <>loading...</> : <>Submit</>}
                        </button>
                    </Box>
                </Box>
            </form>
        </div>
    );
};

export default ServicesForm;
