"use client";

import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Image from 'next/image';
import Family from '../../../public/country-page/family.svg';
import Family1 from '../../../public/country-page/family1.svg';
import Family2 from '../../../public/country-page/family2.svg';

export default function Types({ data }: { data: any }) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const tabs = [
    data?.typesOfLoans["Secured Loans"] && { label: "Secured Loans", image: Family },
    data?.typesOfLoans["Unsecured Loans"] && { label: "Unsecured Loans", image: Family1 },
    data?.typesOfLoans["WithoutCoApplicant"] && { label: "Without Co-Applicant & Collateral", image: Family2 },
  ].filter(Boolean);

  React.useEffect(() => {
    setValue(0);
  }, []);

  return (
    <div className="flex flex-col justify-center items-center space-y-10 mt-20 mx-4 lg:mx-36">
      <h1 className="md:text-[36px] text-2xl text-center font-bold text-[#3A3A3A]">
        Types of Education Loans by  <span className='text-gradient'>{data?.name}</span>
      </h1>
      <Box sx={{ width: '100%', typography: 'body1', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', width: '100%', display: 'flex' }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="loan types tabs"
            TabIndicatorProps={{
              sx: {
                backgroundColor: 'black',
                height: '3px',
              },
            }}
            sx={{ width: '100%' }}
          >
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                label={tab?.label}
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
          </Tabs>
        </Box>
        <Box sx={{ mt: 3, width: '100%', display: 'flex', justifyContent: 'center' }}>
          {tabs[value] && (
            <div className="relative">
              <Image src={tabs[value].image} alt="loan type" height={250} width={700} />
              <p className="text-gradient text-center w-24 font-bold absolute right-3 top-4 md:right-16 md:top-12">
                {data?.loanInterest}
              </p>
            </div>
          )}
        </Box>
      </Box>
    </div>
  );
}
