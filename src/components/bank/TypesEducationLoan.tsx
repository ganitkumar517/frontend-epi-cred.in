"use client";

import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Image from 'next/image';
import Family from '../../../public/country-page/family.svg'
import Family1 from '../../../public/country-page/family1.svg'
import Family2 from '../../../public/country-page/family2.svg'

export default function Types({ data }: { data: any }) {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className='flex flex-col justify-center items-center space-y-10 mt-20'>
      <h1 className='text-[36px] font-bold text-[#3A3A3A]'>Types of Education Loans by {data?.name}</h1>
      <Box sx={{ width: '70%', typography: 'body1', display: 'flex', flexDirection: 'column' }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', width: '100%', display: 'flex' }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example" TabIndicatorProps={{
              sx: {
                backgroundColor: 'black',
                height: '3px',
              }
            }}>
              <Tab label="Secured Loans" value="1" sx={{
                marginRight: 10, color: 'black',
                '&.Mui-selected': {
                  color: 'black',
                  fontWeight: '600',
                },
              }} />
              <Tab label="Unsecured Loans" value="2" sx={{
                marginRight: 10, color: 'black',
                '&.Mui-selected': {
                  color: 'black',
                  fontWeight: '600',
                },
              }} />
              <Tab label="Without Co-Applicant & Collateral" value="3" sx={{
                color: 'black',
                '&.Mui-selected': {
                  color: 'black',
                  fontWeight: '600',
                },
              }} />
            </TabList>
          </Box>
          <Box sx={{ mt: 3, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <TabPanel value="1"><Image src={Family} alt="flag" className=' ' height={250} width={700} /></TabPanel>
            <TabPanel value="2"><Image src={Family1} alt="flag" className=' ' height={250} width={700} /></TabPanel>
            <TabPanel value="3"><Image src={Family2} alt="flag" className=' ' height={250} width={700} /></TabPanel>
          </Box>
        </TabContext>
      </Box>
    </div>
  );
}
