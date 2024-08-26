'use client'

import React from 'react';
import { TextField, RadioGroup, FormControlLabel, Radio, FormControl, FormLabel } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface LoanTypeProps {
    formik: any;
    handleNext: () => void;
    handleBack: () => void;
}

const LoanTypeStep: React.FC<LoanTypeProps> = ({ formik, handleNext, handleBack }) => {
    return (
        <form className='detailForm' onSubmit={formik.handleSubmit}>
            <div className="flex flex-col space-y-4">
                <div className="flex flex-wrap gap-4">
                    <div className='w-full h-20'>
                        <label htmlFor="loanAmount" className="block mb-2 text-sm font-medium text-gray-700">Enter the loan amount (INR)</label>
                        <TextField
                            id="loanAmount"
                            name="loanAmount"
                            placeholder="Enter Amount"
                            fullWidth
                            type="number"
                            value={formik.values.loanAmount}
                            onChange={formik.handleChange}
                            error={formik.touched.loanAmount && Boolean(formik.errors.loanAmount)}
                            helperText={formik.touched.loanAmount && formik.errors.loanAmount}
                        />
                    </div>
                    <div className='w-full mt-10'>
                        <FormControl component="fieldset" error={formik.touched.loanType && Boolean(formik.errors.loanType)}>
                            <FormLabel component="legend" className="block mb-6 font-bold text-secondary-75 !text-3xl">Select the loan type</FormLabel>
                            <RadioGroup
                                id="loanType"
                                name="loanType"
                                value={formik.values.loanType}
                                onChange={formik.handleChange}
                            >
                                <div className='grid grid-cols-2 gap-10 gap-x-20'>
                                    <FormControlLabel
                                        value="Collateral / Secured loan"
                                        control={<Radio />}
                                        label={
                                            <div className='w-[400px] p-4 border rounded-2xl border-gray-300 bg-gray-50' style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                                                <strong className="block text-lg font-semibold text-[#3A3A3A]">Collateral / Secured loan</strong>
                                                <ul className='list-disc px-6'>
                                                    <li className="mt-1 text-sm text-[#3A3A3A]">You need property as a security deposit.</li>
                                                    <li className="mt-1 text-sm text-[#3A3A3A]">Property should be owned by first blood relative of the applicant.</li>
                                                </ul>
                                            </div>
                                        }
                                    />
                                    <FormControlLabel
                                        value="Non-collateral / Unsecured loan"
                                        control={<Radio />}
                                        label={
                                            <div className='w-[400px] p-4  border rounded-2xl border-gray-300 bg-gray-50' style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                                                <strong className="block text-lg font-semibold text-[#3A3A3A]">Non-collateral / Unsecured loan</strong>
                                                <ul className='list-disc px-6'>
                                                    <li className="mt-1 text-sm text-[#3A3A3A]">A co-applicant is required for an unsecured loan.</li>
                                                    <li className="mt-1 text-sm text-[#3A3A3A]">Valid applicants are father, mother, brother, and uncle, etc.</li>
                                                </ul>
                                            </div>
                                        }
                                    />
                                    <FormControlLabel
                                        value="No collateral & Co-applicant"
                                        sx={{ display: 'flex', alignItems: "center" }}
                                        control={<Radio />}
                                        label={
                                            <div className=' w-[400px] p-4 border rounded-2xl border-gray-300 bg-gray-50' style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                                                <strong className="block text-lg font-semibold text-[#3A3A3A]">No collateral & Co-applicant</strong>
                                                <ul className='list-disc px-6'>
                                                    <li className="mt-1 text-sm text-[#3A3A3A]">Neither property nor co-applicant is required.</li>
                                                    <li className="mt-1 text-sm text-[#3A3A3A]">Only available with some banks.</li>
                                                </ul>
                                            </div>
                                        }
                                    />
                                </div>
                            </RadioGroup>
                            {formik.touched.loanType && formik.errors.loanType && (
                                <p className='mt-2 text-sm text-red-600'>{formik.errors.loanType}</p>
                            )}
                        </FormControl>
                    </div>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button type="button" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                        <div className='text-gradient font-bold'>
                            Back
                        </div>
                    </button>
                    <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary" onClick={handleNext}>
                        Submit
                    </button>
                </div>
            </div>
        </form>
    );
};

export default LoanTypeStep;
