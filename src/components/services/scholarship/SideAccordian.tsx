import React, { useState } from 'react';
import { TextField, MenuItem, Select, FormControl, InputLabel, ListItemText } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import Slider from '@mui/material/Slider';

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
  const [activeRange, setActiveRange] = useState<'Amount' | 'Percentage' | null>(null);
  const [countrySearch, setCountrySearch] = useState<string | null>(null);

  const accordionData = [
    { id: '1', title: 'Course Level', content: ["Bachelor's", "Master's", 'Doctoral', 'PG Diploma'] },
    { id: '2', title: 'Scholarship Type', content: ['Academic Merit', 'Need-based', 'Field-Specific', 'Research and Innovation'] },
    { id: '3', title: 'Country', isSearchable: true, options: ['Global', 'US', 'Canada', 'Australia'] },
    { id: '4', title: 'Scholarship Amount', isSlider: true, rangeAmount: [0, 10000000], rangePercentage: [0, 100] },
    { id: '5', title: 'Deadline', content: ['Before June', 'After June'] },
  ];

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

  return (
    <div className="px-7">
      <div className="flex flex-wrap gap-6 justify-center items-center bg-[#E4D4FF99] p-5 rounded-xl px-5">
        <div className="flex gap-6 py-2">
          <button className="text-[#3A3A3A] text-xl font-bold">Add Filter</button>
          <button className="text-blue-600 text-sm font-bold" onClick={onClearAll}>
            Clear All
          </button>
        </div>
        {accordionData.map((accordion) => (
          <FormControl key={accordion.id} style={{ minWidth: 200, backgroundColor: '#FFFFFF', borderRadius: '12px', border: 'none' }}>
            <InputLabel>{accordion.title}</InputLabel>
            {accordion.title === 'Scholarship Amount' && (
              <div>
                <Select
                  multiple
                  value={activeRange ? [activeRange] : []}
                  onChange={(e) => setActiveRange(e.target.value[0] as 'Amount' | 'Percentage')}
                  renderValue={(selected) => selected.join(', ')}
                  displayEmpty
                  sx={{ '& .MuiOutlinedInput-notchedOutline': { border: 'none', width: '150px' }, '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none', width: '150px' }, '& .MuiOutlinedInput-root': { width: '150px' } }}
                >
                  <MenuItem value="Amount">
                    <Checkbox checked={activeRange === 'Amount'} />
                    <ListItemText primary="Amount" />
                  </MenuItem>
                  <MenuItem value="Percentage">
                    <Checkbox checked={activeRange === 'Percentage'} />
                    <ListItemText primary="Percentage" />
                  </MenuItem>
                </Select>
                {activeRange === 'Amount' && (
                  <div className="mt-2 px-3">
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
                    <div className="flex justify-between text-sm">
                      <span>0</span>
                      <span>1 Cr</span>
                    </div>
                  </div>
                )}
                {activeRange === 'Percentage' && (
                  <div className="mt-2 px-3">
                    <Slider
                      value={selectedFiltersQuery['Percentage'] || accordion.rangePercentage}
                      onChange={(e, value) =>
                        handleSliderCommit('Scholarship Amount', value as number[], 'Percentage')
                      }
                      valueLabelDisplay="auto"
                      min={0}
                      max={100}
                    />
                    <div className="flex justify-between text-sm">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>
                )}
              </div>
            )}
            {accordion.isSearchable && (
              <Select
                value={countrySearch || ''}
                onChange={(e) => handleCountryChange(null, e.target.value as string)}
                displayEmpty
                renderValue={(selected) => selected || ''}
                sx={{ '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' } }}
              >
                {accordion.options?.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            )}
            {accordion.title !== 'Scholarship Amount' && !accordion.isSearchable && (
              <Select
                value={selectedFiltersQuery[accordion.title]?.[0] || ''}
                onChange={(e) => onFilterChange(accordion.title, e.target.value)}
                displayEmpty
                renderValue={(selected) => selected || ''}
                sx={{ '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' } }}
              >
                <MenuItem value="">
                  <em>Please Select</em>
                </MenuItem>
                {accordion.content?.map((label) => (
                  <MenuItem key={label} value={label}>
                    {label}
                  </MenuItem>
                ))}
              </Select>
            )}
          </FormControl>
        ))}
      </div>
    </div>
  );
};

export default SideAccordion;