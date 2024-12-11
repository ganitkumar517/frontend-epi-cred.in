'use client';

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Select, MenuItem, ListSubheader } from '@mui/material';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import { Cancel } from '@mui/icons-material';

interface SideAccordionProps {
  onFilterChange: (title: string, filter: string) => void;
  onClearAll: () => void;
  selectedFiltersQuery: { [key: string]: string[] };
}
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const SideAccordion: React.FC<SideAccordionProps> = ({ onFilterChange, onClearAll, selectedFiltersQuery }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['']);
  const [expanded, setExpanded] = useState<string | false>(false);

  const accordionData = [
    { id: '1', title: 'Course Level', content: ['Undergraduate', 'Postgraduate', 'PhD'] },
    { id: '2', title: 'Scholarship Amount', content: ['Up to $10,000', 'Up to $20,000'] },
    { id: '3', title: 'Course Applicable', content: ['Engineering', 'Business', 'Science'] },
    { id: '4', title: 'Scholarship Type', content: ['Merit-based', 'Need-based'] },
    { id: '5', title: 'Scholarship Applicability', content: ['Domestic', 'International'] },
    { id: '6', title: 'Deadline', content: ['Before June', 'After June'] },
    { id: '7', title: 'Student Citizenship', content: ['US', 'Canada', 'International'] },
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

  const handleAccordionChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div>
      {/* Desktop View */}
      <div className="border-r hidden lg:block">
        <div className="p-4">
          <div className="flex justify-between py-2">
            <button className="text-[#3A3A3A] text-xl">Add Filter</button>
            <button className="text-blue-600 text-sm font-bold" onClick={handleClearAllCheckboxes}>
              Clear All
            </button>
          </div>
          <div>
            {accordionData.map((accordion) => (
              <Accordion
                key={accordion.id}
                expanded={expanded === accordion.id}
                onChange={handleAccordionChange(accordion.id)}
                sx={{
                  borderBottom: '1px solid #E0E0E0',
                  boxShadow: 'none',
                  borderRadius: 'none',
                  backgroundColor: expanded === accordion.id ? '#4479CE1A' : '#FFFFFF', // Highlight selected accordion
                  '&:before': {
                    display: 'none', // Remove the default divider line
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel${accordion.id}-content`}
                  id={`panel${accordion.id}-header`}
                  sx={{
                    padding: '8px 16px',
                    fontWeight: expanded === accordion.id ? 'bold' : ' ',
                  }}
                >
                  {accordion.title}
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    padding: '8px 16px',
                  }}
                >
                  {accordion.content.map((label) => (
                    <FormControlLabel
                      key={label}
                      control={
                        <Checkbox
                          checked={isFilterChecked(accordion.title, label)}
                          onChange={() => handleCheckboxChange(accordion.title, label)}
                          inputProps={{ 'aria-label': `Select ${label}` }}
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

      {/* Mobile and Tablet View */}
      <div className="lg:hidden p-4">
        <div className="flex justify-between py-2">
          <button className="text-[#3A3A3A] text-xl">Add Filter</button>
          <button className="text-blue-600 text-sm font-bold " onClick={handleClearAllCheckboxes}>
            Clear All
          </button>
        </div>

        {/* Grouped Select */}
        <label className="hidden" htmlFor="checkboxes-tags-demo" id="select-filter-label">
          Add Filter
        </label>
        <Select
          fullWidth
          displayEmpty
          multiple
          value={selectedFilters}
          defaultValue={selectedFilters}
          open={openDialog}
          onOpen={() => setOpenDialog(true)}
          onClose={() => setOpenDialog(false)}
          id="checkboxes-tags-demo"
          placeholder="Select filter"
          labelId="select-filter-label"
          name="filter"
          renderValue={(selected) => {
            if (selected.length === 0 || (selected.length === 1 && selected[0] === '')) {
              return <p className="text-neutral-400">Select filters</p>;
            }
            return selected.join(', ');
          }}
        >
          <div className="flex justify-between w-full item-center">
            <MenuItem disabled value="">
              <em>Select filters</em>
            </MenuItem>
            <div
              className="text-[#3A3A3A] flex items-center justify-center gap-2 pr-4"
              onClick={() => setOpenDialog(false)}
            >
              <Cancel /> Close
            </div>
          </div>
          {accordionData.map((accordion) => (
            <div key={accordion.id}>
              <ListSubheader>{accordion.title}</ListSubheader>
              {accordion.content.map((label) => (
                <MenuItem
                  key={label}
                  value={label}
                  selected={isFilterChecked(accordion.title, label)}
                  onClick={() => handleCheckboxChange(accordion.title, label)}
                >
                  <Checkbox
                    icon={icon}
                    checkedIcon={checkedIcon}
                    style={{ marginRight: 8 }}
                    checked={isFilterChecked(accordion.title, label)}
                  />
                  {label}
                </MenuItem>
              ))}
            </div>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default SideAccordion;
