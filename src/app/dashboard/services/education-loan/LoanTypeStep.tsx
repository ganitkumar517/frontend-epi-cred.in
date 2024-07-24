// components/steps/LoanTypeStep.tsx
'use client'

import React from 'react';
import { TextField, Button, MenuItem } from '@mui/material';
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
                        <label htmlFor="loanAmount">Enter the loan amount (INR)</label>
                        <TextField
                            id="loanAmount"
                            name="loanAmount"
                            placeholder="Enter Amount"
                            fullWidth
                            value={formik.values.loanAmount}
                            onChange={formik.handleChange}
                            error={formik.touched.loanAmount && Boolean(formik.errors.loanAmount)}
                            helperText={formik.touched.loanAmount && formik.errors.loanAmount}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="loanType">Select the loan type</label>
                        <TextField
                            id="loanType"
                            name="loanType"
                            fullWidth
                            select
                            value={formik.values.loanType}
                            onChange={formik.handleChange}
                            error={formik.touched.loanType && Boolean(formik.errors.loanType)}
                            helperText={formik.touched.loanType && formik.errors.loanType}
                        >
                            <MenuItem value="Collateral / Secured loan">Collateral / Secured loan</MenuItem>
                            <MenuItem value="Non-collateral / Unsecured loan">Non-collateral / Unsecured loan</MenuItem>
                            <MenuItem value="No collateral & Co-applicant">No collateral & Co-applicant</MenuItem>
                        </TextField>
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
