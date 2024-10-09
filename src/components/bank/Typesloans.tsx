"use client";

import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import LoanInterestGraph from './LoanInterestGraph';

export default function TypesLoans() {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className='flex flex-col justify-center items-center space-y-10 mt-20'>
      <Box
        sx={{
          width: '70%',
          typography: 'body1',
          display: 'flex',
          flexDirection: 'column',
          
        }}
      >
        <TabContext value={value}>
          <Box
            sx={{
              borderBottom: 1,
              
              borderColor: 'divider',
              width: '100%',
              display: 'flex',
              overflowX: 'auto',  // Allows horizontal scrolling
            }}
          >
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              TabIndicatorProps={{
                sx: { 
                  backgroundColor: 'black', // bottom line color
                  height: '3px', // bottom line thickness
                }
              }}
            >
              <Tab
                label="Interest rates for different courses"
                value="1"
                sx={{
                  minWidth: 'auto', 
                  textTransform: 'none',
                   marginRight: 4 , 
                   color: 'black', 
                '&.Mui-selected': { 
                  color: 'black', 
                  fontWeight: '600', 
                },
                }}
              />
              <Tab
                label="Interest rates for different countries"
                value="2"
                sx={{
                  minWidth: 'auto', 
                  textTransform: 'none',
                  color: 'black', 
                '&.Mui-selected': { 
                  color: 'black', 
                  fontWeight: '600', 
                }, 
                }}
              />
            </TabList>
          </Box>
          <Box sx={{ mt: 3, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <TabPanel value="1">
              <LoanInterestGraph type="courses" />
            </TabPanel>
            <TabPanel value="2">
              <LoanInterestGraph type="countries" />
            </TabPanel>
          </Box>
        </TabContext>
      </Box>
    </div>
  );
}
