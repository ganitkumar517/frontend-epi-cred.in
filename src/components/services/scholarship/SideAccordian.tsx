'use client';

import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

interface SideAccordianProps {
  onFilterChange: (title: string, filter: string) => void;
  onClearAll: () => void;
  selectedFiltersQuery: { [key: string]: string[] }; // Update type for better clarity
}

const SideAccordian: React.FC<SideAccordianProps> = ({ onFilterChange, onClearAll, selectedFiltersQuery }) => {
  const accordionData = [
    { id: 1, title: 'Course Level', content: ['Undergraduate', 'Postgraduate', 'PhD'] },
    { id: 2, title: 'Scholarship Amount', content: ['Up to $10,000', 'Up to $20,000'] },
    { id: 3, title: 'Course Applicable', content: ['Engineering', 'Business', 'Science'] },
    { id: 4, title: 'Scholarship Type', content: ['Merit-based', 'Need-based'] },
    // { id: 5, title: 'Special Restrictions', content: ['None', 'Gender-specific'] },
    { id: 6, title: 'Scholarship Applicability', content: ['Domestic', 'International'] },
    { id: 7, title: 'Deadline', content: ['Before June', 'After June'] },
    { id: 8, title: 'Student Citizenship', content: ['US', 'Canada', 'International'] },
  ];

  const handleCheckboxChange = (title: string, label: string) => {
    onFilterChange(title, label);
  };

  const handleClearAllCheckboxes = () => {
    onClearAll();
  };

  const isFilterChecked = (title: string, label: string) => {
    return selectedFiltersQuery[title]?.includes(label) || false;
  };

  return (
    <div className='border-r'>
      <div className='p-4'>
        <div className='flex justify-between py-2'>
          <button className='text-[#3A3A3A] text-xl'>Add Filter</button>
          <button className='text-[#3A3A3A] text-sm' onClick={handleClearAllCheckboxes}>
            Clear All
          </button>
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
                {accordion.content.map((label) => (
                  <FormControlLabel
                    key={label}
                    control={
                      <Checkbox
                        checked={isFilterChecked(accordion.title, label)} // Check based on selectedFiltersQuery
                        onChange={() => handleCheckboxChange(accordion.title, label)}
                      />
                    }
                    label={label}
                  />
                ))}
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideAccordian;
