'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Tabs, Tab, Box, Paper } from '@mui/material';
import ChooseLoanAbroad from './ChooseLoanAbroad';
import Eligibility from './Eligibility';
import EducationLoanComponent from './EducationLoanComponent';

const StudyAbroadTabs = () => {
  const [value, setValue] = useState(0);
  const chooseLoanRef = useRef<HTMLDivElement>(null);
  const eligibilityRef = useRef<HTMLDivElement>(null);
  const educationLoanRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    const refs = [chooseLoanRef, eligibilityRef, educationLoanRef];
    refs[newValue].current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Automatically update active tab based on scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLDivElement;
            const refs = [chooseLoanRef.current, eligibilityRef.current, educationLoanRef.current];
            const index = refs.indexOf(target);
            if (index !== -1) {
              setValue(index);
            }
          }
        });
      },
      {
        root: containerRef.current, // Observe within the scrollable container
        threshold: 0.3, // Trigger when 30% of the section is visible
      }
    );

    const refs = [chooseLoanRef, eligibilityRef, educationLoanRef];
    refs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  return (
    <div className='border-gradient !rounded-xl overflow-hidden'>

      <Box
        ref={containerRef}
        sx={{
          height: '700px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          bgcolor: '#f5f5f5',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            position: 'sticky',
            overflowY: 'scroll',
            top: 0,
            zIndex: 1000,
            bgcolor: '#ffffff',
            width: '100%',
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              overflowX: 'auto',
              '.MuiTabs-scroller': {
                overflowY: 'hidden',
              },
              '.MuiTab-root': {
                color: '#000000',
                whiteSpace: 'nowrap',
                fontWeight: 'bold',
                mx: { xs: 1, md: 0 },
                px: { xs: 1, md: 0 },
                py: { xs: 0.5, md: 1 },
                fontSize: { xs: '0.75rem', md: '1rem' },
                textTransform: 'none',
                minHeight: '48px',
                flex: { xs: '0 0 auto', md: 1 }, // make tabs equal width on md+
                textAlign: 'center',
              },
              '.Mui-selected': {
                color: '#000000 !important',
              },
            }}
          >
            <Tab label="Why Choose EpiCred?" />
            <Tab label="Eligibility and Requirements" />
            <Tab label="Loan Schemes and Lenders" />
          </Tabs>


        </Paper>

        {/* Scrollable Content */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            bgcolor: '#f5f5f5',
          }}
        >
          <Box ref={chooseLoanRef} sx={{ minHeight: '100%', p: 3 }}>
            <ChooseLoanAbroad />
          </Box>
          <Box ref={eligibilityRef} sx={{ minHeight: '100%', p: 3 }}>
            <Eligibility />
          </Box>
          <Box ref={educationLoanRef} sx={{ minHeight: '100%', p: 3 }}>
            <EducationLoanComponent />
          </Box>
        </Box>
      </Box>

    </div>
  );
};

export default StudyAbroadTabs;