'use client';

import React, { useState } from 'react';
import Eaccordion from './Eacordion';
import GradingScaleTable from './GradingScaleTable';
import Gpa_Guide from './Gpa_Guide';
import GpaCalculatorOther from './GpaCalculatorOther';
import { MenuItem, Select, SelectChangeEvent } from '@mui/material';
import { cgpaToGpaTable, fourGradingTable, percentageToGpaTable } from './gapConstant';
import { ArrowDropDown } from '@mui/icons-material';

const GpaCalculator: React.FC = () => {
    const [selectedScale, setSelectedScale] = useState('4.0');

    // Update the type of event to SelectChangeEvent
    const handleScaleChange = (event: SelectChangeEvent<string>) => {
        setSelectedScale(event.target.value);
    };

    const tableComponentByCondition = () => {
        if (selectedScale === '10.0') {
            return (
                <div className="lg:w-1/2">
                    <div className='flex justify-between border-gradient mb-2 px-3 py-4 text-start font-sarabun w-full'>
                        <div>CGPA TO GPA</div>
                        <ArrowDropDown />
                    </div>
                    <div>
                        <GradingScaleTable data={cgpaToGpaTable} />
                    </div>
                </div>
            );
        } else if (selectedScale === 'percentage') {
            return (
                <div className="lg:w-1/2">
                    <div className='flex justify-between border-gradient mb-2 px-3 py-4 text-start font-sarabun w-full'>
                        <div>Percentage to GPA</div>
                        <ArrowDropDown />
                    </div>
                    <div>
                        <GradingScaleTable data={percentageToGpaTable} />
                    </div>
                </div>
            );
        }
        return (
            <div className="lg:w-1/2  sm:mx-10">
                <div className='flex justify-between border-gradient mb-2 px-3 py-4 text-start font-sarabun w-full'>
                    <div>4-point Grading Scale Chart</div>
                    <ArrowDropDown />
                </div>
                <div>
                    <GradingScaleTable data={fourGradingTable} />
                </div>
            </div>
        );
    };

    return (
        <div className='flex flex-col gap-10 sm:mx-9 mx-4'>

            <div className="flex flex-col lg:flex-row justify-between gap-6">
                <div className="flex flex-col gap-2 font-sarabun lg:w-1/2">
                    <div className="border-gradient rounded-10 px-4">
                        <label id="grading-scale-label" htmlFor='grading-scale' className="text-sm font-medium text-gray-700 hidden">
                            Select grading scale
                        </label>
                        <Select
                            value={selectedScale}
                            onChange={handleScaleChange}
                            className='w-full outline-none bg-transparent'
                            sx={{ boxShadow: 'none', '.MuiOutlinedInput-notchedOutline': { border: 'none', } }}
                            id='grading-scale'
                            labelId="grading-scale-label"
                            name="scale"
                        >
                            <MenuItem value="4.0">4.0 GPA</MenuItem>
                            <MenuItem value="10.0">CGPA to GPA</MenuItem>
                            <MenuItem value="percentage">Percentage to GPA</MenuItem>
                        </Select>
                    </div>
                    {selectedScale === '4.0' && (
                        <div>
                            <Eaccordion title="4.0 GPA" index={0}>
                                <div></div></Eaccordion>
                        </div>
                    )}
                    {selectedScale === '10.0' && (
                        <div>
                            <GpaCalculatorOther placeholder={"Enter CGPA"} type={selectedScale} />
                        </div>
                    )}
                    {selectedScale === 'percentage' && (
                        <div>
                            <GpaCalculatorOther placeholder={"Enter Percentage"} type={selectedScale} />
                        </div>
                    )}
                </div>
                {tableComponentByCondition()}
            </div>
            <div>
                <Gpa_Guide />
            </div>
        </div>
    );
};

export default GpaCalculator;