'use client'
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

export default function SessionForm() {
    const [countryCode, setCountryCode] = React.useState('IN');

    const handleSubmit = (event) => {
        event.preventDefault();
        // Handle form submission
    };

    const renderMenuItem = (currency) => (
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
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <TextField
                        required
                        fullWidth
                        id="name"
                        label="Name"
                        name="name"
                        autoComplete="name"
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        required
                        fullWidth
                        id="email"
                        label="Email Address"
                        name="email"
                        autoComplete="email"
                    />
                </Grid>
                <Grid item xs={4}>
                    <FormControl fullWidth>
                        <InputLabel id="country-code-label">Country Code</InputLabel>
                        <Select
                            labelId="country-code-label"
                            id="outlined-select-currency"
                            value={countryCode}
                            label="Country Code"
                            onChange={(event) => setCountryCode(event.target.value)}
                        >
                            {renderMenuItem({ "code": "IN", "countryCode": "+91" })}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={8}>
                    <TextField
                        required
                        fullWidth
                        id="mobile"
                        label="Mobile Number"
                        name="mobile"
                        autoComplete="tel"
                    />
                </Grid>
            </Grid>
            <p className='mt-4'>An OTP will be sent to this number for verification.</p>
            <div className='mt-16'>
                <span>
                    By continuing, I have read Epicred’s <span className="text-[#3A71FF]">terms</span> and <span className='text-[#3A71FF]'>privacy policy.</span>
                </span>
                <div className='flex gap-4'>
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                        className="bg-primary-300 py-3 px-8 w-60"
                    >
                        Submit
                    </Button>
                    <span className='text-primary-300 flex items-center'>
                        <PeopleAltIcon />
                        <span className='ml-2 text-base'>Limited seats left</span>
                    </span>
                </div>
                <div className="mt-14">
                    <span className='text-xl'>Already have an account? <span className='text-[#0099FF]'>Click here</span></span>
                </div>
            </div>
        </Box>
    );
}
