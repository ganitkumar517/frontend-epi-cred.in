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


const AcademicInformation = () => {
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
    <div  className='flex flex-col justify-center  '>
        <div className='flex gap-3 px-64 py-3'> 
    <h1 className='text-4xl text-[#02347D] font-bold py-3'>Academic Information</h1>
    <Image src={Academic} alt="gen inform" />
          </div>
          <div className='flex justify-center gap-24'>
            <div>
            <form className="">
  <label  className="block  mb-2 text-base font-sarabun text-[#02347D] ">Highest Level of Education</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
    <option selected>Select Education</option>
    <option value="male"> UG</option>
    <option value="female">PG</option>
  </select>
</form>
<div className='py-6'>

<ThemeProvider theme={theme}>
        <Box sx={{ width: 360 }} className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GPA</label>
            <TextField
              id="gpa"
              value={gpa}
              onChange={gpahandleInputChange}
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
              onChange={gpahandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">4</span>
          </div>
        </Box>
      </ThemeProvider>
</div>
<div >

      <ThemeProvider theme={theme}>
        <Box sx={{ width: 360 }} className="p-4 items-center ">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GRE</label>
            <TextField
              id="gre"
              value={gre}
              onChange={grehandleInputChange}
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
              onChange={grehandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">340</span>
          </div>
        </Box>
      </ThemeProvider>
</div>
<div className='py-6'>

      <ThemeProvider theme={theme}>
        <Box sx={{ width: 360 }} className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">SAT</label>
            <TextField
              id="sat"
              value={sat}
              onChange={satDurationHandleInputChange}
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
              onChange={satDurationHandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">1600</span>
          </div>
        </Box>
      </ThemeProvider>
</div>
            </div>
            <div>
            <form className="">
  <label  className="block  mb-2 text-base font-sarabun text-[#02347D] ">Courses</label>
  <select  className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg  block w-[350px] h-[50px] outline-none px-2">
    <option selected>Select courses</option>
    <option value="male"> UG</option>
    <option value="female">PG</option>
  </select>
</form>
 <div className='flex justify-between pt-8'>
 <div>
                <label  className="block mb-2 text-base font-sarabun text-[#02347D]">Class Rank</label>
                <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[128px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
            <label  className="block mb-2 text-base font-sarabun text-[#02347D]">Class Strength</label>
            <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[128px] h-[50px] outline-none px-2 "  required />
        </div>
 </div>
 <div className='pt-14'>

 <ThemeProvider theme={theme}>
        <Box sx={{ width: 360 }} className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GMAT</label>
            <TextField
              id="gmat"
              value={gmat}
              onChange={gmathandleInputChange}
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
              onChange={gmathandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">800</span>
          </div>
        </Box>
      </ThemeProvider>
 </div>
 <div className='pt-6'>

      <ThemeProvider theme={theme}>
        <Box sx={{ width: 360 }} className="p-4 items-center">
          <div className="flex justify-between items-center mb-4">
            <label htmlFor="loan-tenure" className="mr-4 text-lg   text-[#02347D] font-bold">GPA</label>
            <TextField
              id="act"
              value={act}
              onChange={acthandleInputChange}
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
              onChange={acthandleSliderChange}
              aria-labelledby="input-slider"
              valueLabelDisplay="auto"
              className="flex-grow mx-2"
            />
            <span className="ml-2">36</span>
          </div>
        </Box>
      </ThemeProvider>
 </div>
            </div>

          </div>
      
    </div>
  )
}

export default AcademicInformation
