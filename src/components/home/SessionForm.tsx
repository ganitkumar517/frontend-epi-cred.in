'use client';
import React, { useState } from 'react';
import {
    Box,
    MenuItem,
    TextField,
    Select,
    FormControl,
    Grid
} from '@mui/material';
import { useRouter } from 'next/navigation';

interface Currency {
    code: string;
    countryCode: string;
}

const currencies: Currency[] = [
    { code: 'IN', countryCode: '+91' },
    // Add more currencies as needed
];

const SessionForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        countryCode: 'IN',
        mobile: ''
    });
    const router = useRouter();
    const navigateTo = (item: string): void => {
      const path = `/${item.split(' ').join('-').toLowerCase()}`; 
      router.push(path);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | { name: string; value: unknown }>) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const whatsappMessage = `https://wa.me/919877889609?text=Name:%20${encodeURIComponent(formData.name)}%0AEmail:%20${encodeURIComponent(formData.email)}%0AMobile:%20${encodeURIComponent(formData.countryCode + "-" + formData.mobile)}`;

        window.location.href = whatsappMessage;
    };

    const renderMenuItem = (currency: Currency) => (
        <MenuItem key={currency.code} value={currency.code} className='flex'>
            <img
                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                alt={`${currency.countryCode} flag`}
                className='lg:mr-2.5 mr-1'
                style={{ width: "24px", height: "24px" }}
            />
            {currency.countryCode}
        </MenuItem>
    );

    return (
        <div className='max-w-[514px] sm:p-10 p-2 bg-white lg:rounded-xl lg:shadow-lg xl:rounded-xl xl:shadow-lg xl:border xl:border-[#E6E6E6] lg:border lg:border-[#E6E6E6] lg:style-[box-shadow: 0px 4px 16px 0px #0000001F;] xl:style-[box-shadow: 0px 4px 16px 0px #0000001F;]'>
            <div className='text-center text-3xl  wow animate__animated animate__fadeInUp'>
                <span className='font-bold text-2xl lg:text-4xl relative text-[#3A3A3A]'>
                    Book a live counselling session, for
                    <span className='text-gradient ml-2'>Free !</span>
                </span>
            </div>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <label className='mb-1 wow animate__animated animate__fadeInUp'>Name</label>
                        <TextField
                            required
                            fullWidth
                            id="name"
                            name="name"
                            autoComplete="name"
                            placeholder='Enter your Name'
                            value={formData.name}
                            onChange={(e: any) => handleChange(e)}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <label className='mb-1 wow animate__animated animate__fadeInUp'>Email</label>
                        <TextField
                            required
                            fullWidth
                            id="email"
                            name="email"
                            autoComplete="email"
                            placeholder='Enter your Email'
                            value={formData.email}
                            onChange={(e: any) => handleChange(e)}
                        />
                    </Grid>
                    <Grid item xs={10}>
                        <label className='wow animate__animated animate__fadeInUp -mb-4'>Mobile number</label>
                    </Grid>
                    <Grid item xs={4} className="!pt-0">
                        <FormControl fullWidth>
                            <Select
                                labelId="country-code-label"
                                id="outlined-select-currency"
                                name="countryCode"
                                value={formData.countryCode}
                                onChange={(e: any) => handleChange(e)}
                            >
                                {currencies.map(renderMenuItem)}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={8} className="!pt-0">
                        <TextField
                            required
                            fullWidth
                            id="mobile"
                            name="mobile"
                            autoComplete="tel"
                            placeholder='Enter your Mobile Number'
                            value={formData.mobile}
                            onChange={(e: any) => handleChange(e)}
                        />
                    </Grid>
                </Grid>
                <div className='mt-4 text-xs font-sarabun'>
                    An OTP will be sent to this number for verification.
                </div>
                <Box className='mt-6 text-center'>
                    <div className="text-xs font-sarabun">
                        By continuing, I have read Epicred’s <span className="text-[#3A71FF] cursor-pointer">terms</span> and <span className='text-[#3A71FF] cursor-pointer'  onClick={() => navigateTo('privacy policy')}>privacy policy.</span>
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
            </Box>
        </div >
    );
}

export default SessionForm;