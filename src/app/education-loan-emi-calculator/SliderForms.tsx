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
  setEmiResult: (result: { emi: number; totalInterest: number; totalPayment: number; loanTenure: number }) => void;
}

export default function LoanTenureSlider({ setEmiResult }: LoanTenureSliderProps) {
  const [courseDuration, setCourseDuration] = React.useState<number>(6);
  const [tenure, setTenure] = React.useState<number>(1);
  const [loanAmount, setLoanAmount] = React.useState<number>(100000);
  const [interestRate, setInterestRate] = React.useState<number>(8);
  const [moratoriumPeriodPayment, setMoratoriumPeriodPayment] = React.useState<string>('none');
  const [gracePeriod, setGracePeriod] = React.useState<any>(6);
  const [psi, setPsi] = React.useState<number>(0);
  const [maxPsi, setMaxPsi] = React.useState<number>(0);
  

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };
  
  const amounthandleSliderChange = (event: Event, newValue: number | number[]) => {
    setLoanAmount(newValue as number);
  };
  
  const amounthandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value.replace(/,/g, '').replace(/^0+/, ''); // Remove commas and leading zeros
    setLoanAmount(rawValue === '' ? 0 : Number(rawValue));
  };

  const ratehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setInterestRate(newValue as number);
  };

  const ratehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value.replace(/^0+/, ''); // Remove leading zeros
    setInterestRate(inputValue === '' ? 0 : Number(inputValue));
  };

  const courseDurationHandleSliderChange = (event: Event, newValue: number | number[]) => {
    setCourseDuration(newValue as number);
  };

  const courseDurationHandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = Number(event.target.value);
  
    // Enforce min and max values
    if (inputValue < 6) {
      setCourseDuration(6); // Set to minimum value
    } else if (inputValue > 72) {
      setCourseDuration(72); // Set to maximum value
    } else {
      setCourseDuration(inputValue);
    }
  };

  const handleChange = (event: SelectChangeEvent<string>) => {
    setMoratoriumPeriodPayment(event.target.value);
  };

  const handleChange1 = (event: SelectChangeEvent<string>) => {
    setGracePeriod(event.target.value);
  };

  const tenurehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setTenure(newValue as number);
  };

  const tenurehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value.replace(/^0+/, ''); // Remove leading zeros
    setTenure(inputValue === '' ? 0 : Number(inputValue));
  };

  const calculateEMI = (principal: number, rate: number, timeInYears: number) => {
    const r = rate / (12 * 100); 
    const t = timeInYears * 12; 
    return Math.ceil(principal * r * Math.pow(1 + r, t) / (Math.pow(1 + r, t) - 1));
  };

  const updateMaxPsi = () => {
    const monthlyInterest = Math.round(loanAmount * (interestRate / (12 * 100)));
    setMaxPsi(monthlyInterest);
  };

  const recalculateEMI = () => {
    const totalMonths = courseDuration + gracePeriod;
    const repaymentMonths = tenure * 12; // Convert tenure from years to months
    const monthlyInterestRate = interestRate / (12 * 100);

    let calculatedEMI = 0;
    let totalPaymentValue = 0;
    let totalInterestValue = 0;

    if (moratoriumPeriodPayment === 'fullEMI') {
      calculatedEMI = calculateEMI(loanAmount, interestRate, (totalMonths + repaymentMonths) / 12);
      totalPaymentValue = calculatedEMI * (totalMonths + repaymentMonths);
    } else {
      let principalAtRepayment = loanAmount;
      if (moratoriumPeriodPayment === 'full') {
        const moratoriumInterest = Math.round(loanAmount * monthlyInterestRate * totalMonths);
        totalPaymentValue += moratoriumInterest;
      } else if (moratoriumPeriodPayment === 'partial') {
        const moratoriumInterest = Math.round(loanAmount * monthlyInterestRate * totalMonths);
        totalPaymentValue += psi * totalMonths;
        principalAtRepayment += moratoriumInterest - (psi * totalMonths);
      } else {
        principalAtRepayment += Math.round(loanAmount * monthlyInterestRate * totalMonths);
      }

      calculatedEMI = calculateEMI(principalAtRepayment, interestRate, repaymentMonths / 12);
      totalPaymentValue += calculatedEMI * repaymentMonths;
    }

    totalInterestValue = totalPaymentValue - loanAmount;
    setEmiResult({
      emi: calculatedEMI,
      totalInterest: Math.round(totalInterestValue),
      totalPayment: Math.round(totalPaymentValue),
      loanTenure: tenure,
    });
  };

  React.useEffect(() => {
    updateMaxPsi();
  }, [loanAmount, interestRate]);

  React.useEffect(() => {
    recalculateEMI();
  }, [loanAmount, interestRate, tenure, courseDuration, moratoriumPeriodPayment, gracePeriod, psi]);
  return (
    <div className=" ">
      <ThemeProvider theme={theme}>
        <Box className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="course-duration" className="mr-4 text-lg font-bold">Course Duration</label>
            <TextField
              id="course-duration"
              value={courseDuration === 5 ? "" : courseDuration}
              onChange={courseDurationHandleInputChange}
              variant="outlined"
              size="small"
              className="w-40 h-[32px]"
              inputProps={{
                min: 6,
                max: 72,
                type: 'number',
              }}
            />
          </div>
          <div className="flex items-center">
            <span className="mr-2">6 months</span>
            <Slider
              value={courseDuration}
              min={6}
              max={72}
              onChange={courseDurationHandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">72 months</span>
          </div>
        </Box>
      </ThemeProvider>
      {/* // loan Amount // */}
      <ThemeProvider theme={theme}>
    <Box className="p-4 items-center">
      <div className="flex justify-between items-center mb-4">
        <label htmlFor="loan-amount" className="mr-4 text-lg font-bold">
          Loan amount
        </label>
        <TextField
          id="loan-amount"
          value={formatNumber(loanAmount)}
          onChange={amounthandleInputChange}
          variant="outlined"
          size="small"
          className="w-40"
          inputProps={{
            min: 100000,
            max: 30000000,
            type: 'text',
          }}
        />
      </div>
      <div className="flex items-center">
        <span className="mr-2">1,00,000</span>
        <Slider
          value={loanAmount}
          min={100000}
          max={30000000}
          onChange={amounthandleSliderChange}
          aria-label="input-slider"
          valueLabelDisplay="auto"
          className="flex-grow mx-2"
        />
        <span className="ml-2">3,00,00,000</span>
      </div>
    </Box>
  </ThemeProvider>
      {/* // Interest rate // */}

      <ThemeProvider theme={theme}>
        <Box className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="interest-rate" className="mr-4 text-lg font-bold">Interest rate</label>
            <TextField
              id="interest-rate"
              value={interestRate}
              onChange={ratehandleInputChange}
              variant="outlined"
              size="small"
              className=" w-40"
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
              value={interestRate}
              min={8}
              max={20}
              onChange={ratehandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">20%</span>
          </div>
        </Box>
      </ThemeProvider>

      {/* // loan Tenure // */}

      <ThemeProvider theme={theme}>
        <Box className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg font-bold">Loan tenure</label>
            <TextField
              id="loan-tenure"

              value={tenure}
              onChange={tenurehandleInputChange}
              variant="outlined"
              size="small"
              className=" w-40 h-[32px]"
              inputProps={{
                min: 1,
                max: 20,
                type: 'number',
              }}
            />
          </div>
          <div className="flex items-center">
            <span className="mr-2">1 year</span>
            <Slider
              value={tenure}
              min={1}
              max={20}
              onChange={tenurehandleSliderChange}
              aria-label="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">20 years</span>
          </div>
        </Box>
      </ThemeProvider>

      <ThemeProvider theme={theme}>
        <Box className="p-4 ">
          <div className="flex justify-between items-center">
            <p className="text-base md:text-lg font-sarabun">Will you be paying anything during the moratorium period (course duration plus the grace period)?</p>
            <Select
              value={moratoriumPeriodPayment}
              onChange={handleChange}
              variant="outlined"
              size="small"
              className="w-40 h-[32px]"
              inputProps={{
                'aria-label': 'Select an option',
              }}
            >
              <MenuItem value="none">No</MenuItem>
              <MenuItem value="full">Yes, full simple interest</MenuItem>
              <MenuItem value="partial">Yes, only partial interest</MenuItem>
              <MenuItem value="fullEMI">Yes, full EMI from month 1</MenuItem>
            </Select>
          </div>
        </Box>
      </ThemeProvider>

      {moratoriumPeriodPayment === 'partial' && (
        <TextField
          label={`PSI (Maximum: ${maxPsi})`}
          type="number"
          value={psi}
          onChange={(e) => setPsi(Math.min(Number(e.target.value), maxPsi))}
          fullWidth
          margin="normal"
        />
      )}

      <ThemeProvider theme={theme}>
        <Box className="p-4 ">
          <div className="flex justify-between items-center">
            <p className="text-base md:text-lg font-sarabun">Grace Period: How many months after your course you will start paying EMI?</p>
            <Select
              value={gracePeriod}
              onChange={handleChange1}
              variant="outlined"
              size="small"
              className=" w-40 h-[32px]"
              inputProps={{
                'aria-label': 'Select an option',
              }}
            >
              <MenuItem value={0}>0 (No Grace Period)</MenuItem>
              <MenuItem value={1}>1 months</MenuItem>
              <MenuItem value={2}>2 months</MenuItem>
              <MenuItem value={3}>3 months</MenuItem>
              <MenuItem value={4}>4 months</MenuItem>
              <MenuItem value={5}>5 months</MenuItem>
              <MenuItem value={6}>6 months</MenuItem>
              <MenuItem value={7}>7 months</MenuItem>
              <MenuItem value={8}>8 months</MenuItem>
              <MenuItem value={9}>9 months</MenuItem>
              <MenuItem value={10}>10 months</MenuItem>
              <MenuItem value={11}>11 months</MenuItem>
              <MenuItem value={12}>12 months</MenuItem>
            </Select>
          </div>
        </Box>
      </ThemeProvider>


      <div className='flex justify-center items-center '>
        {/* <button
          onClick={handleCalculate}
          className="shin  bg-custom-effect p-2  w-[300px]  rounded-10  text-white font-bold   hover:scale-105 transition-custom"
        >
          {buttonLabel}
        </button> */}
        <div className=''>
        </div>
      </div>
    </div>
  );
}
