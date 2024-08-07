'use client';
import React from 'react';
import {
    Box,
    Button,
    MenuItem,
    TextField,
    Typography,
    Select,
    FormControl,
    InputLabel,
    Grid,
} from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

interface Currency {
    code: string;
    countryCode: string;
}

const currencies: Currency[] = [
    { code: 'IN', countryCode: '+91' },
    // Add more currencies as needed
];

const SessionForm: React.FC = () => {
    const [countryCode, setCountryCode] = React.useState<string>('IN');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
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
        <div className='max-w-[514px] p-10 bg-white lg:rounded-xl lg:shadow-lg xl:rounded-xl xl:shadow-lg xl:border xl:border-[#E6E6E6] lg:border lg:border-[#E6E6E6] lg:style-[box-shadow: 0px 4px 16px 0px #0000001F;] xl:style-[box-shadow: 0px 4px 16px 0px #0000001F;]'>
            <div className='text-center text-3xl  wow animate__animated animate__fadeInUp'>
                <span className='font-bold text-4xl relative text-[#3A3A3A]'>
                    Book a live counselling session, For
                    <span className='text-gradient ml-2'>Free !</span>
                </span>
            </div>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <label className='mb-1  wow animate__animated animate__fadeInUp'>Name</label>
                        <TextField
                            required
                            fullWidth
                            id="name"
                            name="name"
                            autoComplete="name"
                            placeholder='Enter your Name'
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <label className='mb-1  wow animate__animated animate__fadeInUp'>Email</label>
                        <TextField
                            required
                            fullWidth
                            id="email"
                            name="email"
                            autoComplete="email"
                            placeholder='Enter your Email'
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
                                value={countryCode}
                                onChange={(event) => setCountryCode(event.target.value as string)}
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
                    <Box className='flex gap-4 justify-center  wow animate__animated animate__fadeInUp'>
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
