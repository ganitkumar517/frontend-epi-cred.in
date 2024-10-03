"use client";

import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Image from 'next/image';
import Family from '../../../public/country-page/family.svg';
import Family1 from '../../../public/country-page/family1.svg';
import Family2 from '../../../public/country-page/family2.svg';

export default function Types({ data }: { data: any }) {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const tabs = [
    data?.typesOfLoans["Secured Loans"] && { label: "Secured Loans", value: "1", image: Family },
    data?.typesOfLoans["Unsecured Loans"] && { label: "Unsecured Loans", value: "2", image: Family1 },
    data?.typesOfLoans["WithoutCoApplicant"] && { label: "Without Co-Applicant & Collateral", value: "3", image: Family2 },
  ].filter(Boolean);

  React.useEffect(() => {
    setValue(tabs[0].value)
  }, [tabs, data])

  return (
    <div className="flex flex-col justify-center items-center space-y-10 mt-20 mx-4 lg:mx-36">
      <h1 className="md:text-[36px] text-2xl text-center font-bold text-[#3A3A3A]">
        Types of Education Loans by {data?.name}
      </h1>
      <Box sx={{ width: '100%', typography: 'body1', display: 'flex', flexDirection: 'column' }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', width: '100%', display: 'flex' }}>
            <TabList
              onChange={handleChange}
              aria-label="loan types tabs"
              TabIndicatorProps={{
                sx: {
                  backgroundColor: 'black',
                  height: '3px',
                }
              }}
            >
              {tabs.map((tab, index) => (
                <Tab
                  key={index}
                  label={tab?.label}
                  value={tab?.value}
                  sx={{
                    marginRight: 10,
                    color: 'black',
                    '&.Mui-selected': {
                      color: 'black',
                      fontWeight: '600',
                    },
                  }}
                />
              ))}
            </TabList>
          </Box>
          <Box sx={{ mt: 3, width: '100%', display: 'flex', justifyContent: 'center' }}>
            {tabs.map((tab, index) => (
              <TabPanel key={index} value={tab?.value}>
                <div className="relative">
                  <Image src={tab?.image} alt="loan type" height={250} width={700} />
                  <p className="text-gradient text-center w-24 font-bold absolute right-3 top-4 md:right-16 md:top-12">
                    {data?.loanInterest}
                  </p>
                </div>
              </TabPanel>
            ))}
          </Box>
        </TabContext>
      </Box>
    </div>
  );
}
