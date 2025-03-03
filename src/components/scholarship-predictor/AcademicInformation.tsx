'use client';

import React from 'react'
import Image from 'next/image'
import Academic from "../../../public/tools/academic.svg"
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


const AcademicInformation = ({ formik }: { formik: any }) => {
  const [gpa, setGpa] = React.useState<number>(1)
  const [gre, setGre] = React.useState<number>(0)
  const [sat, setSat] = React.useState<number>(0)
  const [gmat, setGmat] = React.useState<number>(0)
  const [act, setAct] = React.useState<number>(0)

  const gpahandleSliderChange = (event: Event, newValue: number | number[]) => {
    setGpa(newValue as number);
  };

  const gpahandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGpa(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const grehandleSliderChange = (event: Event, newValue: number | number[]) => {
    setGre(newValue as number);
  };

  const grehandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGre(event.target.value === '' ? 0 : Number(event.target.value));
  };


  const satDurationHandleSliderChange = (event: Event, newValue: number | number[]) => {
    setSat(newValue as number);
  };
  const satDurationHandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSat(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const gmathandleSliderChange = (event: Event, newValue: number | number[]) => {
    setGmat(newValue as number);
  };

  const gmathandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGmat(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const acthandleSliderChange = (event: Event, newValue: number | number[]) => {
    setAct(newValue as number);
  };

  const acthandleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAct(event.target.value === '' ? 0 : Number(event.target.value));
  };

  return (
    <div className='flex flex-col justify-center  '>
      <div className='flex gap-3 px-64 py-3'>
        <h1 className='text-4xl text-[#02347D] font-bold py-3'>Academic Information</h1>
        <Image src={Academic} alt="gen inform" />
      </div>
      <div className='flex justify-center gap-24'>
        <div>
          <div className="h-20">
            <label className="block  mb-2 text-base font-sarabun text-[#02347D] ">Highest Level of Education</label>
            <select
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2"
              name="highestEducation"
              value={formik.values.highestEducation}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option value="">Select Education</option>
              <option value="UG">UG</option>
              <option value="PG">PG</option>
            </select>
            {formik.touched.highestEducation && formik.errors.highestEducation ? (
              <div className="text-red-600">{formik.errors.highestEducation}</div>
            ) : null}
          </div>
          <div className='py-6'>

            <ThemeProvider theme={theme}>
              <Box sx={{ width: 360 }} className="p-4 items-center h-28">
                <div className="flex justify-between items-center mb-4 ">
                  <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GPA</label>
                  <TextField
                    id="gpa"
                    name="gpa"
                    value={formik.values.gpa}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    // onChange={gpahandleInputChange}
                    variant="outlined"
                    size="small"
                    className="w-20 h-[48px] rounded-2xl"
                    inputProps={{
                      min: 1,
                      max: 4,
                      type: 'number',
                    }}
                  />
                </div>
                <div className="flex items-center">
                  <span className="mr-2">1</span>
                  <Slider
                    min={1}
                    max={4}
                    value={formik.values.gpa}
                    onChange={(event, value) => formik.setFieldValue('gpa', value)}
                    aria-labelledby="input-slider"
                    valueLabelDisplay="auto"
                    className="flex-grow mx-2"
                  />
                  <span className="ml-2">4</span>
                </div>
                {formik.touched.gpa && formik.errors.gpa ? (
                  <div className="text-red-600">{formik.errors.gpa}</div>
                ) : null}

              </Box>
            </ThemeProvider>
          </div>
          <div >

            <ThemeProvider theme={theme}>
              <Box sx={{ width: 360 }} className="p-4 items-center h-28">
                <div className="flex justify-between items-center mb-4">
                  <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GRE</label>
                  <TextField
                    id="gre"
                    name="gre"
                    value={formik.values.gre}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    variant="outlined"
                    size="small"
                    className="w-20 h-[48px] rounded-2xl"
                    inputProps={{
                      min: 0,
                      max: 340,
                      type: 'number',
                    }}
                  />
                </div>
                <div className="flex items-center">
                  <span className="mr-2">0</span>
                  <Slider
                    min={0}
                    max={340}
                    value={formik.values.gre}
                    onChange={(event, value) => formik.setFieldValue('gre', value)}
                    aria-labelledby="input-slider"
                    valueLabelDisplay="auto"
                    className="flex-grow mx-2"
                  />
                  <span className="ml-2">340</span>
                </div>
                {formik.touched.gre && formik.errors.gre ? (
                  <div className="text-red-600">{formik.errors.gre}</div>
                ) : null}
              </Box>
            </ThemeProvider>
          </div>
          <div className='py-6'>

            <ThemeProvider theme={theme}>
              <Box sx={{ width: 360 }} className="p-4 items-center h-28">
                <div className="flex justify-between items-center mb-4">
                  <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">SAT</label>
                  <TextField
                    id="sat"
                    name="sat"
                    value={formik.values.sat}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    variant="outlined"
                    size="small"
                    className="w-20 h-[48px] rounded-2xl"
                    inputProps={{
                      min: 0,
                      max: 1600,
                      type: 'number',
                    }}
                  />
                </div>
                <div className="flex items-center">
                  <span className="mr-2">0</span>
                  <Slider
                    min={0}
                    max={1600}
                    value={formik.values.sat}
                    onChange={(event, value) => formik.setFieldValue('sat', value)}
                    aria-labelledby="input-slider"
                    valueLabelDisplay="auto"
                    className="flex-grow mx-2"
                  />
                  <span className="ml-2">1600</span>
                </div>
                {formik.touched.sat && formik.errors.sat ? (
                  <div className="text-red-600">{formik.errors.sat}</div>
                ) : null}
              </Box>
            </ThemeProvider>
          </div>
        </div>
        <div>
          <div className="h-20">
            <label className="block  mb-2 text-base font-sarabun text-[#02347D] ">Courses</label>
            <select
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2"
              name="courses"
              value={formik.values.courses}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option selected>Select courses</option>
              <option value="Undergraduate"> UG</option>
              <option value="Masters">PG</option>
            </select>
            {formik.touched.courses && formik.errors.courses ? (
              <div className="text-red-600">{formik.errors.courses}</div>
            ) : null}
          </div>
          <div className='flex justify-between pt-8'>
            <div className='h-20'>
              <label className="block mb-2 text-base font-sarabun text-[#02347D]">Class Rank</label>
              <input type="text" id="first_name"
                name="classRank"
                value={formik.values.classRank}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[128px] h-[50px] outline-none px-2 " />
              {formik.touched.classRank && formik.errors.classRank ? (
                <div className="text-red-600">{formik.errors.classRank}</div>
              ) : null}
            </div>
            <div className='h-20'>
              <label className="block mb-2 text-base font-sarabun text-[#02347D]">Class Strength</label>
              <input type="text" id="first_name"
                name="classStrength"
                value={formik.values.classStrength}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[128px] h-[50px] outline-none px-2 " />
              {formik.touched.classStrength && formik.errors.classStrength ? (
                <div className="text-red-600">{formik.errors.classStrength}</div>
              ) : null}
            </div>
          </div>
          <div className='pt-14'>

            <ThemeProvider theme={theme}>
              <Box sx={{ width: 360 }} className="p-4 items-center h-28">
                <div className="flex justify-between items-center mb-4">
                  <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GMAT</label>
                  <TextField
                    id="gmat"
                    name='gmat'
                    value={formik.values.gmat}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    variant="outlined"
                    size="small"
                    className="w-20 h-[48px] rounded-2xl"
                    inputProps={{
                      min: 0,
                      max: 800,
                      type: 'number',
                    }}
                  />
                </div>
                <div className="flex items-center">
                  <span className="mr-2">0</span>
                  <Slider
                    min={0}
                    max={800}
                    value={formik.values.gmat}
                    onChange={(event, value) => formik.setFieldValue('gmat', value)}
                    aria-labelledby="input-slider"
                    valueLabelDisplay="auto"
                    className="flex-grow mx-2"
                  />
                  <span className="ml-2">800</span>
                </div>
                {formik.touched.gmat && formik.errors.gmat ? (
                  <div className="text-red-600">{formik.errors.gmat}</div>
                ) : null}
              </Box>
            </ThemeProvider>
          </div>
          <div className='pt-6'>

            <ThemeProvider theme={theme}>
              <Box sx={{ width: 360 }} className="p-4 items-center h-28">
                <div className="flex justify-between items-center mb-4">
                  <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">ACT</label>
                  <TextField
                    id="act"
                    value={formik.values.act}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    variant="outlined"
                    size="small"
                    className="w-20 h-[48px] rounded-2xl"
                    inputProps={{
                      min: 0,
                      max: 36,
                      type: 'number',
                    }}
                  />
                </div>
                <div className="flex items-center">
                  <span className="mr-2">0</span>
                  <Slider
                    min={0}
                    max={36}
                    value={formik.values.act}
                    onChange={(event, value) => formik.setFieldValue('act', value)}
                    aria-labelledby="input-slider"
                    valueLabelDisplay="auto"
                    className="flex-grow mx-2"
                  />
                  <span className="ml-2">36</span>
                </div>
                {formik.touched.act && formik.errors.act ? (
                  <div className="text-red-600">{formik.errors.act}</div>
                ) : null}
              </Box>
            </ThemeProvider>
          </div>
        </div>

      </div>

    </div>
  )
}

export default AcademicInformation
