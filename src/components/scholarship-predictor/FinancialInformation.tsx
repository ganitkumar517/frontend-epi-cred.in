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

const FinancialInformation = ({ formik }: { formik: any }) => {

  return (
    <div className='flex flex-col justify-center  '>
      <div className='flex gap-3 px-64 py-3'>
        <h1 className='text-4xl text-[#02347D] font-bold'>Financial Information</h1>
        <Image src={Financial} alt="fin inform" />
      </div>
      <div className='flex justify-center gap-24'>
        <div className='flex flex-col gap-6'>
          <div>
            <ThemeProvider theme={theme}>
              <Box sx={{ width: 370 }} className="p-4 items-center h-28">
                <div className="flex  items-center mb-4">
                  <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">Family Income (monthly)</label>
                  <TextField
                    id="income"
                    name="income"
                    value={formik.values.income}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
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
                    value={formik.values.income}
                    onChange={(event, value) => formik.setFieldValue('income', value)}
                    aria-labelledby="input-slider"
                    valueLabelDisplay="auto"
                    className="flex-grow mx-2"
                  />
                  <span className="ml-2 whitespace-nowrap">10 Cr</span>
                </div>
                {formik.touched.income && formik.errors.income ? (
                  <div className="text-red-600">{formik.errors.income}</div>
                ) : null}
              </Box>
            </ThemeProvider>
          </div>
          <div className=" px-4 py-5 h-20">
            <label className="block  mb-2 text-base font-sarabun text-[#02347D] ">No. of Dependents in college</label>
            <select
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[337px] h-[50px] outline-none px-2"
              name='dependentsInCollege'
              value={formik.values.dependentsInCollege}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option className='' selected>Select dependents</option>
              <option value={1}> 1</option>
              <option value={2}>2</option>
              <option value={3}> 3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
              <option value={6}> 6</option>
            </select>
            {formik.touched.dependentsInCollege && formik.errors.dependentsInCollege ? (
              <div className="text-red-600">{formik.errors.dependentsInCollege}</div>
            ) : null}
          </div>

        </div>
        <div>
          <div className="pt-4 h-20">
            <label className="block  mb-2 text-base font-sarabun text-[#02347D] ">No. of Dependents</label>
            <select
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2"
              name='dependents'
              value={formik.values.dependents}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option selected>Select dependents</option>
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
              <option value={6}>6</option>
            </select>
            {formik.touched.dependents && formik.errors.dependents ? (
              <div className="text-red-600">{formik.errors.dependents}</div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FinancialInformation
