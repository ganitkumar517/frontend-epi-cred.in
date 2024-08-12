'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { SelectChangeEvent } from '@mui/material/Select';
import { createTheme, ThemeProvider } from '@mui/material/styles';



const theme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'pink',
          },
        },
        notchedOutline: {
          borderColor: 'pink',
        },
      },
    },
  },
});

interface LoanTenureSliderProps {
  setEmiResult: (result: { emi: number; totalInterest: number; totalPayment: number }) => void;
  buttonLabel: string;
}



export default function LoanTenureSlider({ setEmiResult , buttonLabel}: LoanTenureSliderProps) {
  const [amount, setAmount] = React.useState<number>(100000);
  const [rate, setRate] = React.useState<number>(8);
  const [tenure, setTenure] = React.useState<number>(6);
  const [selectedOption, setSelectedOption] = React.useState<string>('No');
  const [selectedOptions, setSelectedOptions] = React.useState<string>('6 months');
 
  

  const amounthandleSliderChange = (event: Event, newValue: number | number[]) => {
    setAmount(newValue as number);
  };

  const amounthandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const ratehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setRate(newValue as number);
  };

  const ratehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRate(event.target.value === '' ? 0 : Number(event.target.value));
  };
 

  const handleChange = (event: SelectChangeEvent<string>) => {
    setSelectedOption(event.target.value);
  };
  const handleChange1 = (event: SelectChangeEvent<string>) => {
    setSelectedOptions(event.target.value);
  };


  const tenurehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setTenure(newValue as number);
  };

  const tenurehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTenure(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const calculateEMI = () => {
    const principal = amount;
    const monthlyRate = rate / (12 * 100); // Convert annual rate to monthly and percentage
    const months = tenure;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setEmiResult({ emi, totalInterest, totalPayment });
  };

  return (
    <div className="space-y-16">
      {/* // loan Amount // */}
      <ThemeProvider theme={theme}>
      <Box sx={{ width: 880 }} className="p-4 items-center">
        <div className="flex justify-between items-center mb-4">
          <label htmlFor="loan-amount" className="mr-4 text-lg font-bold">Loan amount</label>
          <TextField
            id="loan-amount"
           
            value={amount}
            onChange={amounthandleInputChange}
            variant="outlined"
            size="small"
            className="w-60 "
            inputProps={{
              min: 100000,
              max: 50000000,
              type: 'number',
            }}
          />
        </div>
        <div className="flex items-center">
          <span className="mr-2">100,000</span>
          <Slider
            value={amount}
            min={100000}
            max={50000000}
            onChange={amounthandleSliderChange}
            aria-labelledby="input-slider"
            valueLabelDisplay="auto"
            className="flex-grow mx-2"
          />
          <span className="ml-2">50,000,000</span>
        </div>
      </Box>
    </ThemeProvider>

 {/* // Interest rate // */}

    <ThemeProvider theme={theme}>
      <Box sx={{ width: 880 }} className="p-4 items-center">
        <div className="flex justify-between items-center mb-4">
        <label htmlFor="Interest-rate" className="mr-4 text-lg font-bold">Interest rate</label>
          <TextField
            id="interest-rate"
            // label="Interest Rate (%)"
            value={rate}
            onChange={ratehandleInputChange}
            variant="outlined"
            size="small"
            className="w-60"
            inputProps={{
              min: 8,
              max: 20,
              type: 'number',
            }}
          />
        </div>
        <div className="flex items-center">
          <span className="mr-2">8%</span>
          <Slider
            value={rate}
            min={8}
            max={20}
            onChange={ratehandleSliderChange}
            aria-labelledby="input-slider"
            valueLabelDisplay="auto"
            className="flex-grow mx-2"
          />
          <span className="ml-2">20%</span>
        </div>
      </Box>
    </ThemeProvider>

    {/* // loan Tenure // */}

    <ThemeProvider theme={theme}>
      <Box sx={{ width: 880 }} className="p-4 items-center">
        <div className="flex justify-between items-center mb-4">
        <label htmlFor="loan-tenure" className="mr-4 text-lg font-bold">Loan tenure</label>
          <TextField
            id="loan-tenure"
           
            value={tenure}
            onChange={tenurehandleInputChange}
            variant="outlined"
            size="small"
            className="w-60 h-[48px]"
            inputProps={{
              min: 6,
              max: 72,
              type: 'number',
            }}
          />
        </div>
        <div className="flex items-center">
          <span className="mr-2">6months</span>
          <Slider
            value={tenure}
            min={6}
            max={72}
            onChange={tenurehandleSliderChange}
            aria-labelledby="input-slider"
            valueLabelDisplay="auto"
            className="flex-grow mx-2"
          />
          <span className="ml-2">72months</span>
        </div>
      </Box>
    </ThemeProvider>

    <ThemeProvider theme={theme}>
      <Box sx={{ width: 880 }} className="p-4 ">
        <div className="flex justify-between items-center">
          <p className="text-[20px] font-sarabun">Will you be paying anything during the moratorium period<br/> (course duration plus the grace period)?</p>
          <Select
            value={selectedOption}
            onChange={handleChange}
            variant="outlined"
            size="small"
            className="w-60 h-[48px]"
            inputProps={{
              'aria-label': 'Select an option',
            }}
          >
            <MenuItem value="No">No</MenuItem>
            <MenuItem value="Option 1">Yes, full simple interest</MenuItem>
            <MenuItem value="Option 2">Yes, only partial interest</MenuItem>
            <MenuItem value="Option 3">Yes, full EMI from month 1</MenuItem>
          </Select>
        </div>
      </Box>
    </ThemeProvider>


    <ThemeProvider theme={theme}>
      <Box sx={{ width: 880 }} className="p-4 ">
        <div className="flex justify-between items-center">
          <p className="text-[20px] font-sarabun">Grace Period: How many months after your course you will<br/> start paying EMI?</p>
          <Select
            value={selectedOptions}
            onChange={handleChange1}
            variant="outlined"
            size="small"
            className="w-60 h-[48px]"
            inputProps={{
              'aria-label': 'Select an option',
            }}
          >
            <MenuItem value="6 months">6 months</MenuItem>
            <MenuItem value="Option 1">0 (No Grace Period)</MenuItem>
            <MenuItem value="Option 2">1 months</MenuItem>
            <MenuItem value="Option 3">2 months</MenuItem>
            <MenuItem value="Option 4">3 months</MenuItem>
            <MenuItem value="Option 5">4 months</MenuItem>
            <MenuItem value="Option 6">5 months</MenuItem>
            <MenuItem value="Option 7">6 months</MenuItem>
            <MenuItem value="Option 8">7 months</MenuItem>
            <MenuItem value="Option 9">8 months</MenuItem>
            <MenuItem value="Option 10">9 months</MenuItem>
            <MenuItem value="Option 11">10 months</MenuItem>
            <MenuItem value="Option 12">11 months</MenuItem>
            <MenuItem value="Option 13">12 months</MenuItem>
          </Select>
        </div>
      </Box>
    </ThemeProvider>

    <ThemeProvider theme={theme}>
      <Box sx={{ width: 880 }} className="p-4 items-center ">
        <div className="flex justify-between items-center mb-4">
        <label htmlFor="loan-tenure" className="mr-4 text-[20px] font-sarabun">After the grace period, in how many years you will repay<br/> the education loan?</label>
          <TextField
            id="year"
            variant="outlined"
            size="small"
            className="w-60 h-[48px]"
          />
        </div>
        
      </Box>
    </ThemeProvider>

    <div className='flex justify-center items-center py-8'>
    <button
            onClick={calculateEMI}
            className="shin  bg-custom-effect p-2  w-[300px]  rounded-10  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
          >
        {buttonLabel}
          </button>

    </div> 
    </div>
  );
}
