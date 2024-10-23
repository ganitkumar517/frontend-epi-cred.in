'use client'

import React, { useState } from 'react'
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Slider from '@mui/material/Slider';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { SelectChangeEvent } from '@mui/material/Select';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import OutputGraph from './OutputGraph';
import { useMediaQuery } from '@mui/material';
import Link from 'next/link';
import { averageSalary } from './constant'
const theme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {

      },
    },
  },
});

const InputValue = () => {
  const countryList = Object.keys(averageSalary)
  const [courseDuration, setCourseDuration] = React.useState<number>(0);
  const [loanAmount, setLoanAmount] = React.useState<number>(100000);
  const [income, setIncome] = React.useState<number>(100000);
  const [feesCost, setFeesCost] = React.useState<number>(100000);
  const [interestRate, setInterestRate] = React.useState<number>(8);
  const [course, setCourse] = useState('');
  const [ranking, setRanking] = useState('');
  const [country, setCountry] = useState('');
  const [currency, setCurrency] = useState('');
  const [result, setResult] = useState(null);

  const isMobile = useMediaQuery('(max-width:600px)');


  const handleCourseChange = (event: SelectChangeEvent) => {
    setCourse(event.target.value as string);
  };

  const handleRankingChange = (event: SelectChangeEvent) => {
    setRanking(event.target.value as string);
  };

  const handleCountryChange = (event: SelectChangeEvent) => {
    setCountry(event.target.value as string);
  };

  const handleCurrencyChange = (event: SelectChangeEvent) => {
    setCurrency(event.target.value as string);
  };

  const courseDurationHandleSliderChange = (event: Event, newValue: number | number[]) => {
    setCourseDuration(newValue as number);
  };

  const courseDurationHandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCourseDuration(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const amounthandleSliderChange = (event: Event, newValue: number | number[]) => {
    setLoanAmount(newValue as number);
  };

  const amounthandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLoanAmount(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const feesCosthandleSliderChange = (event: Event, newValue: number | number[]) => {
    setFeesCost(newValue as number);
  };
  const feesCosthandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFeesCost(event.target.value === '' ? 0 : Number(event.target.value));
  };
  const incomehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setIncome(newValue as number);
  };

  const incomehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIncome(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const ratehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setInterestRate(newValue as number);
  };

  const ratehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInterestRate(event.target.value === '' ? 0 : Number(event.target.value));
  };

  // const calculateResult = () => {
  //   const monthlyInterestRate = interestRate / 100 / 12;
  //   const numberOfPayments = courseDuration * 12; // assuming course duration is in years
  //   const monthlyEMI = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
  //     (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

  //   // Total payment calculation
  //   const totalPayment = monthlyEMI * numberOfPayments;
  //   const salaryRange = averageSalary[country]?.[selectedCourse];

  //   // Extracting minimum and maximum salaries
  //   const [minSalary, maxSalary] = salaryRange 
  //     ? salaryRange.replace(/\$/g, '').split(' - ').map(salary => parseInt(salary.replace(/,/g, '').trim()))
  //     : [0, 0];

  //   // Projecting salary over the next 10 years (assumes constant average salary)
  //   const averageSalaryValue = (minSalary + maxSalary) / 2;
  //   const projectedSalaries = Array.from({ length: 10 }, (_, index) => averageSalaryValue * (index + 1)); // Calculate salary for each year

  //   setResult({ totalPayment, projectedSalaries });
  //   };



  return (
    <div>
      <div className='flex flex-col lg:flex-row justify-center gap-4'>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center justify-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center gap-20 mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label htmlFor="loan-tenure" className=" sm:text-base text-sm text-[#3A3A3A] pl-2">Select loan amount(%) </label>
              <TextField
                id="loan-tenure"
                value={courseDuration}
                onChange={courseDurationHandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6] text-[#4479CE] font-bold"
                InputProps={{
                  style: {
                    border: 'none',
                    color: '#4479CE',
                    fontWeight: 'bold',
                  },
                }}
                inputProps={{
                  min: 0,
                  max: 100,
                  type: 'number',
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      border: 'none',
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={courseDuration}
              min={0}
              max={100}
              onChange={courseDurationHandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <div className="flex justify-between text-[#ABAFB1] ">
              <span className="mr-2">0%</span>
              <span className="">100%</span>
            </div>
          </Box>
        </ThemeProvider>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center  mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label htmlFor="loan-tenure" className=" sm:text-base text-sm text-[#3A3A3A] pl-2">Expected annual salary after college (INR) </label>
              <TextField
                id="loan-tenure"
                value={loanAmount}
                onChange={amounthandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                InputProps={{
                  style: {
                    border: 'none',
                    color: '#4479CE',
                    fontWeight: 'bold',
                  },
                }}
                inputProps={{
                  min: 100000,
                  max: 5000000,
                  type: 'number',
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      border: 'none',
                    },
                  },
                }}

              />
            </div>
            <Slider
              value={loanAmount}
              min={100000}
              max={5000000}
              onChange={amounthandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <div className="flex justify-between text-[#ABAFB1] ">
              <span className="mr-2">100000</span>
              <span className="">5000000</span>
            </div>
          </Box>
        </ThemeProvider>
      </div>
      <div className='flex  flex-col lg:flex-row justify-center gap-4'>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center gap-20 mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label htmlFor="loan-tenure" className="sm:text-base text-sm text-[#3A3A3A] pl-2">Rate of interest(%) </label>
              <TextField
                id="loan-tenure"
                value={interestRate}
                onChange={ratehandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                inputProps={{
                  min: 0,
                  max: 20,
                  type: 'number',
                }}
                InputProps={{
                  style: {
                    border: 'none',
                    color: '#4479CE',
                    fontWeight: 'bold',
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      border: 'none',
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={interestRate}
              min={0}
              max={20}
              onChange={ratehandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <div className="flex justify-between text-[#ABAFB1] ">
              <span className="mr-2">0%</span>
              <span className="">20%</span>
            </div>
          </Box>
        </ThemeProvider>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center  mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label htmlFor="loan-tenure" className=" sm:text-base text-sm text-[#3A3A3A] pl-2">Earning during college (Optional) </label>
              <TextField
                id="loan-tenure"
                value={income}
                onChange={incomehandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                inputProps={{
                  min: 0,
                  max: 200000,
                  type: 'number',
                }}
                InputProps={{
                  style: {
                    border: 'none',
                    color: '#4479CE',
                    fontWeight: 'bold',
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      border: 'none',
                    },
                  },
                }}
              />
            </div>
            <Slider
              value={income}
              min={0}
              max={200000}
              onChange={incomehandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <div className="flex justify-between text-[#ABAFB1] ">
              <span className="mr-2">0</span>
              <span className="">200000</span>
            </div>
          </Box>
        </ThemeProvider>
      </div>
      <div className='flex flex-col lg:flex-row justify-center gap-8 '>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418, }}>
          <InputLabel id="select-course-label">Select Course</InputLabel>
          <Select
            labelId="select-course-label"
            value={course}
            onChange={handleCourseChange}
            label="Select Course"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {Object.keys(countryList).map((ele) => (
              <MenuItem value={ele}>
                {ele}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418, }}>
          <InputLabel id="select-ranking-label">Select College Ranking</InputLabel>
          <Select
            labelId="select-ranking-label"
            value={ranking}
            onChange={handleRankingChange}
            label="Select College Ranking"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={20}>1-10</MenuItem>
            <MenuItem value={21}>10-20</MenuItem>
            <MenuItem value={22}>20-30</MenuItem>
          </Select>
        </FormControl>
      </div>

      <div className="flex flex-col lg:flex-row justify-center gap-8 pt-6">
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418, }}>
          <InputLabel id="select-country-label">Select Country</InputLabel>
          <Select
            labelId="select-country-label"
            value={country || 'Others'}
            onChange={handleCountryChange}
            label="Select Country"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              },
            }}
          >
            <MenuItem disabled value="">
              <em>None</em>
            </MenuItem>
            {countryList.map((ele) => (
              <MenuItem value={ele}>{ele}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, minWidth: isMobile ? '' : 418, }}>
          <InputLabel id="demo-simple-select-autowidth-label">Select Course Duration</InputLabel>
          <Select
            labelId="demo-simple-select-autowidth-label"
            id="demo-simple-select-autowidth"
            value=''

            autoWidth
            label="Select Course Duration"
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#4479CE",
              },
              "& .MuiSelect-icon": {
                color: "#4479CE",
              }
            }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={6}>6 Months</MenuItem>
            <MenuItem value={12}>12 Months</MenuItem>
            <MenuItem value={18}>18 Months</MenuItem>
            <MenuItem value={24}>24 Months</MenuItem>
            <MenuItem value={36}>36 Months</MenuItem>
            <MenuItem value={48}>48 Months</MenuItem>
            <MenuItem value={60}>60 Months</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className='flex  flex-col lg:flex-row justify-center items-end gap-4 pt-4'>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <div className="flex justify-between items-center  mb-2 border border-[#4479CE] p-1 rounded-md ">
              <label htmlFor="loan-tenure" className=" sm:text-base text-sm text-[#3A3A3A] pl-2">Enter Cost (Education + Living) (INR) </label>
              <TextField
                id="loan-tenure"
                value={feesCost}
                onChange={feesCosthandleInputChange}
                size="small"
                className="w-28 bg-[#E6E6E6]  text-[#4479CE] font-bold "
                InputProps={{
                  style: {
                    border: 'none',
                    color: '#4479CE',
                    fontWeight: 'bold',
                  },
                }}
                inputProps={{
                  min: 100000,
                  max: 5000000,
                  type: 'number',
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      border: 'none',
                    },
                  },
                }}

              />
            </div>
            <Slider
              value={feesCost}
              min={100000}
              max={5000000}
              onChange={feesCosthandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <div className="flex justify-between text-[#ABAFB1] ">
              <span className="mr-2">100000</span>
              <span className="">5000000</span>
            </div>
          </Box>
        </ThemeProvider>
        <ThemeProvider theme={theme}>
          <Box className="p-4 items-center w-full lg:w-[450px]">
            <Link href={'/cost-of-study-abroad'}> <p className='underline text-blue-700  pb-9 text-center'>click to check cost of (Education + Living)</p></Link>
          </Box>
        </ThemeProvider>
      </div>
      <div className='flex flex-col lg:flex-row justify-center gap-4 pt-10'>
        <div className='lg:mx-0 mx-2'>

          <button

            className="shin bg-custom-effect p-2 lg:w-[440px] h-[58px] w-full  rounded-10 mt-1.5 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
          >
            Calculate Earning
          </button>
        </div>

      </div>
      <OutputGraph />
    </div>
  )
}

export default InputValue
