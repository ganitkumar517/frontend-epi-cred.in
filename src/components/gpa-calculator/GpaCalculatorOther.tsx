import React, { useState } from 'react';
import { TextField } from '@mui/material';
import Edialog from './Edialog';

export default function GpaCalculatorOther({ placeholder, type }: any) {
    const [gpa, setGpa] = useState<string | null>(null);
    const [result, setResult] = useState<number | null>(null);
    const [isAllowedCalculate, setIsAllowedCalculate] = useState(false);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        const numericValue = parseFloat(value);
        if (type === '10.0' && numericValue <= 10) {
            setGpa(value);
            setIsAllowedCalculate(value === '');
        } else if (type === 'percentage' && numericValue <= 100) {
            setGpa(value);
            setIsAllowedCalculate(value === '');
        }
    };

    const calculateGPA = () => {
        if (!gpa) {
            return; // If gpa is null or an empty string, exit early
        }

        let calculatedGPA = 0;
        const value = parseFloat(gpa);

        if (type === '10.0') {
            calculatedGPA = (value / 9.5) * 4;
        } else if (type === 'percentage') {
            calculatedGPA = (value / 100) * 4;
        }

        setResult(calculatedGPA); // Store result as a number
    };

    const clearGrades = () => {
        setGpa(null); // Use null instead of an empty string
        setResult(null);
        setIsAllowedCalculate(false);
    };
    const minInputValue = type === '10.0' ? 0 : 0;
    const maxInputValue = type === '10.0' ? 10 : 100;

    return (
        <div>

            <TextField
                type="number"
                value={gpa}
                onChange={handleInputChange}
                variant="outlined"
                fullWidth
                margin="normal"
                placeholder={placeholder}
                sx={{
                    borderRadius: '20px !important',
                    border: '1px solid transparent',
                    backgroundClip: 'padding-box', // Fix for the gradient border inside the input
                    borderImageSource: 'linear-gradient(45deg, #DA00FF 0%, #4479CE 100%)',
                    borderImageSlice: 5,
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '10px', // Apply the border-radius to the inner input as well
                        '& fieldset': {
                            border: 'none', // Remove the default border to show the gradient
                        },
                    },
                }}
                InputProps={{ inputProps: { min: minInputValue, max: maxInputValue } }}
            />
            <div className='flex flex-col sm:flex-row justify-center sm:justify-between'>
                <Edialog value={result ?? 0}>
                    <button
                        className={`  shin bg-custom-effect   sm:mr-8 text-white  wow animate__animated animate__fadeInUp hover:scale-105 transition-custom border-gray-300 w-full sm:w-[200px] p-3 rounded-[5px] mt-4 sm:mt-0 font-semibold   ${!gpa ? 'cursor-not-allowed' : ''}`}
                        onClick={calculateGPA}
                        disabled={!gpa}
                        type='submit'
                    >
                        Calculate GPA
                    </button>
                </Edialog>

                <button
                    className='border border-gradient  w-full sm:w-[200px] p-3 rounded-[5px] mt-4 sm:mt-0 font-semibold text-[#3A3A3A]'
                    onClick={clearGrades}
                >
                    Clear Grades
                </button>
            </div>
        </div>
    );
}