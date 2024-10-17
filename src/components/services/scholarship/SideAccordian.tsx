'use client'

import React, { useState } from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

const SideAccordian = ({ onFilterChange, onClearAll }) => {
  const [checkedState, setCheckedState] = useState({});

  const accordionData = [
    {
      id: 1,
      title: 'Course Level',
      content: [
        { label: 'Undergraduate' },
        { label: 'Postgraduate' },
        { label: 'PhD' }
      ]
    },
    {
      id: 2,
      title: 'Scholarship Amount',
      content: [
        { label: 'Up to $10,000' },
        { label: 'Up to $20,000' }
      ]
    },
    {
      id: 3,
      title: 'Course Applicable',
      content: [
        { label: 'Engineering' },
        { label: 'Business' },
        { label: 'Science' }
      ]
    },
    {
      id: 4,
      title: 'Scholarship Type',
      content: [
        { label: 'Merit-based' },
        { label: 'Need-based' }
      ]
    },
    {
      id: 5,
      title: 'Special Restrictions',
      content: [
        { label: 'None' },
        { label: 'Gender-specific' }
      ]
    },
    {
      id: 6,
      title: 'Scholarship Applicability',
      content: [
        { label: 'Domestic' },
        { label: 'International' }
      ]
    },
    {
      id: 7,
      title: 'Deadline',
      content: [
        { label: 'Before June' },
        { label: 'After June' }
      ]
    },
    {
      id: 8,
      title: 'Student Citizenship',
      content: [
        { label: 'US' },
        { label: 'Canada' },
        { label: 'International' }
      ]
    }
  ];

  const handleCheckboxChange = (label: string) => {
    // Update the local checkedState based on the label
    setCheckedState(prevState => ({
      ...prevState,
      [label]: !prevState[label] // Toggle the checked state
    }));
    
    // Notify parent component about the filter change
    onFilterChange(label);
  };

  const handleClearAllCheckboxes = () => {
    const resetCheckedState = {};
    accordionData.forEach((accordion) => {
      accordion.content.forEach((option) => {
        resetCheckedState[option.label] = false;
      });
    });
    setCheckedState(resetCheckedState);
    onClearAll();
  };

  return (
    <div className='border-r'>
      <div className='p-4'>
        <div className='flex justify-between py-2'>
          <button className='text-[#3A3A3A] text-xl'>Add Filter</button>
          <button className='text-[#3A3A3A] text-sm' onClick={handleClearAllCheckboxes}>clear all</button>
        </div>
        <div>
          {accordionData.map((accordion) => (
            <Accordion key={accordion.id} style={{ marginBottom: '12px' }}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${accordion.id}-content`}
                id={`panel${accordion.id}-header`}
              >
                {accordion.title}
              </AccordionSummary>
              <AccordionDetails>
                {accordion.content.map((option, index) => (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        checked={checkedState[option.label] || false}
                        onChange={() => handleCheckboxChange(option.label)}
                      />
                    }
                    label={option.label}
                  />
                ))}
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SideAccordian;
