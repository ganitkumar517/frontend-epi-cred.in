import React, { useState } from 'react';
import { TextField, MenuItem, Select, FormControl, InputLabel, ListItemText } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import Slider from '@mui/material/Slider';
import { useRouter } from 'next/navigation';
import CloseIcon from '@mui/icons-material/Close';
import TuneIcon from '@mui/icons-material/Tune';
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
  const router = useRouter();
  const accordionData = [
    { id: '1', title: 'Country', isSearchable: true, options: ['Global', 'USA', 'Canada', 'Australia', 'Germany', 'UK', 'New Zealand', 'Ireland', 'France'] },
    { id: '2', title: 'Course Level', content: ["Bachelor's", "Master's", 'Doctoral', 'PG Diploma'] },
    { id: '3', title: 'Type', content: ['Academic Merit', 'Need-based', 'Field-Specific', 'Research and Innovation'] },
    { id: '4', title: 'Amount', isSlider: true, rangeAmount: [], rangePercentage: [] },
    { id: '5', title: 'Deadline', content: ['Before June', 'After June'] },
  ];

  // Helper to set slider filter to default range when switching type
  const handleAmountTypeChange = (type: 'Amount' | 'Percentage') => {
    setActiveRange(type);
    if (type === 'Amount') {
      // Set default range for amount
      onSliderChange('Scholarship Amount', [0, 10000000]);
    } else if (type === 'Percentage') {
      // Set default range for percentage
      onSliderChange('Percentage', [0, 100]);
    }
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
    const formattedValue = value?.toLowerCase();
    if (formattedValue === 'global') {
      window.location.href = '/scholarships';
    } else if (formattedValue === 'new zealand') {
      window.location.href = '/scholarships/new-zealand';
    } else {
      window.location.href = `/scholarships/${formattedValue}`;
    }
    setCountrySearch(value);
    // onFilterChange('Country', value);
  };

  const clearAll = () => {
    setActiveRange(null);
    onClearAll();
  };
  console.log(selectedFiltersQuery, 'selectedFiltersQuery')
  return (
    <div id='filter' className="lg:px-20 px-4 ">
      <div className='bg-[#E4D4FF99] p-5 rounded-xl px-5'>
        <div className="flex flex-wrap gap-6 justify-center items-center">
          <div className="flex gap-6 py-2">
            <button className="text-[#3A3A3A] text-xl font-bold flex items-center gap-3"> <TuneIcon /> Filters</button>
            {
              Object.entries(selectedFiltersQuery).some(
                ([key, value]) =>
                  Array.isArray(value) && value.length > 0
              ) && (
                <button
                  className="bg-white px-3 text-blue-500 py-1 rounded-md text-xs font-bold flex items-center gap-2"
                  onClick={() => {
                    // If country is selected, also push to /scholarships
                    if (
                      selectedFiltersQuery['Country'] &&
                      Array.isArray(selectedFiltersQuery['Country']) &&
                      selectedFiltersQuery['Country'].length > 0
                    ) {
                      clearAll();
                      window.location.href = '/scholarships';
                    } else {
                      clearAll();
                    }
                  }}
                >
                  <CloseIcon className='text-sm' /> Clear All
                </button>
              )
            }
          </div>
          {accordionData.map((accordion) => (
            <FormControl key={accordion.id} style={{ minWidth: 180, backgroundColor: '#FFFFFF', borderRadius: '12px', border: 'none' }} className="w-full md:w-auto">
              <InputLabel>{accordion.title}</InputLabel>
              {accordion.title === 'Amount' && (
                <div>
                  <Select
                    value={activeRange ? [activeRange] : []}
                    onChange={(e) => handleAmountTypeChange(e.target.value as 'Amount' | 'Percentage')}
                    renderValue={(selected) => selected.join(', ')}
                    displayEmpty
                    sx={{ '& .MuiOutlinedInput-notchedOutline': { border: 'none', width: '150px' }, '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none', width: '150px' }, width: '100%' }}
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
                </div>
              )}
              {accordion.isSearchable && (
                <Select
                  value={countrySearch || selectedFiltersQuery['Country']?.[0] || ''}
                  onChange={(e) => handleCountryChange(null, e.target.value as string)}
                  displayEmpty
                  renderValue={(selected) => selected || ''}
                  sx={{ '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' }, width: '100%' }}
                >
                  {accordion.options?.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              )}
              {accordion.title !== 'Amount' && !accordion.isSearchable && (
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
        {/* Defensive: Only render Sliders if values are arrays and not null/undefined */}
        {activeRange && (
          <div className='mt-4 px-3'>
            {activeRange === 'Amount' && (
              <div className="mt-2 px-3">
                <Slider
                  value={
                    Array.isArray(selectedFiltersQuery['Scholarship Amount']) && selectedFiltersQuery['Scholarship Amount'].length === 2
                      ? selectedFiltersQuery['Scholarship Amount']
                      : [0, 10000000]
                  }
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
                  value={
                    Array.isArray(selectedFiltersQuery['Percentage']) && selectedFiltersQuery['Percentage'].length === 2
                      ? selectedFiltersQuery['Percentage']
                      : [0, 100]
                  }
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
      </div>
    </div>
  );
};

export default SideAccordion;