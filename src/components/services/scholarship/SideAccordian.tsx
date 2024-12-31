import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Slider from '@mui/material/Slider';
import { TextField, Autocomplete } from '@mui/material';

interface SideAccordionProps {
  onFilterChange: (title: string, filter: any) => void;
  onClearAll: () => void;
  selectedFiltersQuery: { [key: string]: any };
  onSliderChange: (title: 'Scholarship Amount' | 'Percentage', values: number[]) => void;
}

const SideAccordion: React.FC<SideAccordionProps> = ({
  onFilterChange,
  onSliderChange,
  onClearAll,
  selectedFiltersQuery,
}) => {
  const [expanded, setExpanded] = useState<string | false>(false);
  const [activeRange, setActiveRange] = useState<'Amount' | 'Percentage' | null>(null);
  const [countrySearch, setCountrySearch] = useState<string | null>(null);

  const accordionData = [
    { id: '1', title: 'Course Level', content: ["Bachelor's", "Master's", 'Doctoral', 'PG Diploma'] },
    { id: '2', title: 'Scholarship Type', content: ['Academic Merit', 'Need-based', 'Field-Specific', 'Research and Innovation'] },
    { id: '3', title: 'Country', isSearchable: true, options: ['US', 'Canada', 'Global', 'Australia'] },
    { id: '4', title: 'Scholarship Amount', isSlider: true, rangeAmount: [0, 10000000], rangePercentage: [0, 100] },
    { id: '5', title: 'Deadline', content: ['Before June', 'After June'] },
  ];

  const handleAccordionChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handleSliderCommit = (
    title: 'Scholarship Amount',
    values: number | number[],
    rangeType: 'Amount' | 'Percentage'
  ) => {
    if (Array.isArray(values)) {
      onSliderChange(rangeType === 'Amount' ? 'Scholarship Amount' : 'Percentage', values);
      setActiveRange(rangeType);
    }
  };

  const handleCountryChange = (_: any, value: string | null) => {
    setCountrySearch(value);
    onFilterChange('Country', value);
  };

  const handleCheckboxChange = (title: string, label: string) => {
    onFilterChange(title, label);
  };

  const isFilterChecked = (title: string, label: string) => {
    return selectedFiltersQuery[title]?.includes(label) || false;
  };

  return (
    <div className="border-r p-4 ">
      <div className="flex justify-between py-2">
        <button className="text-[#3A3A3A] text-xl font-bold">Add Filter</button>
        <button className="text-blue-600 text-sm font-bold" onClick={onClearAll}>
          Clear All
        </button>
      </div>

      {accordionData.map((accordion) => (
        <Accordion
          key={accordion.id}
          expanded={expanded === accordion.id}
          onChange={handleAccordionChange(accordion.id)}
          sx={{
            borderBottom: '1px solid #E0E0E0',
            boxShadow: 'none',
            backgroundColor: expanded === accordion.id ? '#4479CE1A' : '#FFFFFF',
            '&:before': { display: 'none' },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`panel${accordion.id}-content`}
            id={`panel${accordion.id}-header`}
            sx={{ padding: '8px 16px' }}
          >
            {accordion.title}
          </AccordionSummary>

          <AccordionDetails sx={{ padding: '8px 16px' }}>
            {accordion.title === 'Scholarship Amount' && (
              <div>
                <p className="text-sm font-medium">Choose Range Type</p>
                <div className="flex items-center gap-4">
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={activeRange === 'Amount'}
                        onChange={() => setActiveRange('Amount')}
                      />
                    }
                    label="Amount"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={activeRange === 'Percentage'}
                        onChange={() => setActiveRange('Percentage')}
                      />
                    }
                    label="Percentage"
                  />
                </div>

                {activeRange === 'Amount' && (
                  <div>
                    <p className="text-sm font-medium mt-2">Amount Range</p>
                    <div className="flex items-center">
                      <span className="mr-3">0</span>
                      <Slider
                        value={selectedFiltersQuery['Scholarship Amount'] || accordion.rangeAmount}
                        onChange={(e, value) =>
                          handleSliderCommit('Scholarship Amount', value as number[], 'Amount')
                        }
                        valueLabelDisplay="auto"
                        min={0}
                        max={10000000}
                        step={100000}
                      />
                      <span className="ml-3 whitespace-nowrap">1 Cr</span>
                    </div>
                  </div>
                )}

                {activeRange === 'Percentage' && (
                  <div>
                    <p className="text-sm font-medium mt-2">Percentage Range</p>
                    <div className="flex items-center">
                      <span className="mr-3">0%</span>
                      <Slider
                        value={selectedFiltersQuery['Percentage'] || accordion.rangePercentage}
                        onChange={(e, value) =>
                          handleSliderCommit('Scholarship Amount', value as number[], 'Percentage')
                        }
                        valueLabelDisplay="auto"
                        min={0}
                        max={100}
                      />
                      <span className="ml-3">100%</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {accordion.isSearchable && (
              <Autocomplete
                options={accordion.options || []}
                value={countrySearch}
                onChange={handleCountryChange}
                renderInput={(params) => <TextField {...params} label="Search Country" />}
              />
            )}

            {accordion.title === 'Scholarship Type' && (
              <div className="flex flex-col gap-2">
                {accordion.content?.map((label) => (
                  <FormControlLabel
                    key={label}
                    control={
                      <Checkbox
                        checked={isFilterChecked(accordion.title, label)}
                        onChange={() => handleCheckboxChange(accordion.title, label)}
                      />
                    }
                    label={label}
                  />
                ))}
              </div>
            )}

            {accordion.title === 'Course Level' && (
              <div className="flex md:flex-row flex-col gap-2">
                {accordion.content?.map((label) => (
                  <FormControlLabel
                    key={label}
                    control={
                      <Checkbox
                        checked={isFilterChecked(accordion.title, label)}
                        onChange={() => handleCheckboxChange(accordion.title, label)}
                      />
                    }
                    label={label}
                  />
                ))}
              </div>
            )}
            {accordion.title === 'Deadline' && (
              <div className="flex md:flex-row flex-col gap-2">
                {accordion.content?.map((label) => (
                  <FormControlLabel
                    key={label}
                    control={
                      <Checkbox
                        checked={isFilterChecked(accordion.title, label)}
                        onChange={() => handleCheckboxChange(accordion.title, label)}
                      />
                    }
                    label={label}
                  />
                ))}
              </div>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default SideAccordion;
