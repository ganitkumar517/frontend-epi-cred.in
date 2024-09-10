'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Financial from "../../../public/tools/financial.svg"
import { Box, Slider, TextField, ThemeProvider } from '@mui/material'
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#E6E6E6',
            },
          },
          notchedOutline: {
            borderColor: '#E6E6E6',
          },
        },
      },
    },
  });

const FinancialInformation = () => {
    const [income, setIncome] = React.useState<number>(100000)

    const incomehandleSliderChange = (event: Event, newValue: number | number[]) => {
        setIncome(newValue as number);
      };
    
      const incomehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIncome(event.target.value === '' ? 0 : Number(event.target.value));
      };
  return (
    <div className='flex flex-col justify-center  '>
      <div className='flex gap-3 px-64 py-3'> 
    <h1 className='text-4xl text-[#02347D] font-bold'>Financial Information</h1>
    <Image src={Financial} alt="fin inform" />
          </div>
          <div className='flex justify-center gap-24'>
          <div>
            <div>
          <ThemeProvider theme={theme}>
        <Box sx={{ width: 370 }} className="p-4 items-center">
          <div className="flex  items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">Family Income (monthly)</label>
            <TextField
              id="gpa"
              value={income}
              onChange={incomehandleInputChange}
              variant="outlined"
              size="small"
              className="w-50 h-[48px] rounded-2xl"
              inputProps={{
                min: 100000,
                max: 100000000,
                type: 'number',
              }}
            />
          </div>
          <div className="flex items-center">
            <span className="mr-2 whitespace-nowrap">1 L</span>
            <Slider
              min={100000}
              max={100000000}
              onChange={incomehandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2 whitespace-nowrap">10 Cr</span>
          </div>
        </Box>
      </ThemeProvider>
            </div>
            <form className=" px-4 py-5">
  <label  className="block  mb-2 text-base font-sarabun text-[#02347D] ">No. of Dependents in college</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[337px] h-[50px] outline-none px-2">
    <option className='' selected>Select dependants</option>
    <option value="male"> UG</option>
    <option value="female">PG</option>
  </select>
</form>

          </div>
          <div>
          <form className="pt-4">
  <label  className="block  mb-2 text-base font-sarabun text-[#02347D] ">No. of Dependents</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
    <option selected>Select dependants</option>
    <option value="male"> UG</option>
    <option value="female">PG</option>
  </select>
</form>
          </div>
          </div>
    </div>
  )
}

export default FinancialInformation
