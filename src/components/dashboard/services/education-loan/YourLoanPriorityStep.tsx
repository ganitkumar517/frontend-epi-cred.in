// components/steps/YourLoanPriorityStep.tsx
import React from 'react';
import { TextField, Button, MenuItem } from '@mui/material';

interface YourLoanPriorityProps {
    formik: any;
    handleBack: () => void;
}

const YourLoanPriorityStep: React.FC<YourLoanPriorityProps> = ({ formik, handleBack }) => {
    return (
        <form className='detailForm' onSubmit={formik.handleSubmit}>
            <div className="flex flex-col space-y-4">
                <div className="flex flex-wrap gap-4">
                    <div className='w-full h-20'>
                        <label htmlFor="loanAmount">Loan Amount</label>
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
                    <div className='w-full h-20'>
                        <label htmlFor="approvalTime">Select the time within you want loan approval</label>
                        <TextField
                            id="approvalTime"
                            name="approvalTime"
                            fullWidth
                            select
                            value={formik.values.approvalTime || 'default'}
                            onChange={formik.handleChange}
                            error={formik.touched.approvalTime && Boolean(formik.errors.approvalTime)}
                            helperText={formik.touched.approvalTime && formik.errors.approvalTime}
                        >
                            <MenuItem value='default' disabled >
                                <div className='text-[#969696] opacity-30'>
                                    Select Time
                                </div>
                            </MenuItem>
                            <MenuItem value="1 Week">1 Week</MenuItem>
                            <MenuItem value="2 Weeks">2 Weeks</MenuItem>
                            <MenuItem value="1 Month">1 Month</MenuItem>
                        </TextField>
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="loanTerm">Select your loan tenure</label>
                        <TextField
                            id="loanTerm"
                            name="loanTerm"
                            fullWidth
                            select
                            value={formik.values.loanTerm || 'default'}
                            onChange={formik.handleChange}
                            error={formik.touched.loanTerm && Boolean(formik.errors.loanTerm)}
                            helperText={formik.touched.loanTerm && formik.errors.loanTerm}
                        >
                            <MenuItem value='default' disabled >
                                <div className='text-[#969696] opacity-30'>
                                    Select Loan Tenure
                                </div>
                            </MenuItem>
                            <MenuItem value="1 Year">1 Year</MenuItem>
                            <MenuItem value="2 Years">2 Years</MenuItem>
                            <MenuItem value="3 Years">3 Years</MenuItem>
                        </TextField>
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="disbursementTime">Select the preferred disbursement time</label>
                        <TextField
                            id="disbursementTime"
                            name="disbursementTime"
                            fullWidth
                            select
                            value={formik.values.disbursementTime || 'default'}
                            onChange={formik.handleChange}
                            error={formik.touched.disbursementTime && Boolean(formik.errors.disbursementTime)}
                            helperText={formik.touched.disbursementTime && formik.errors.disbursementTime}
                        >
                            <MenuItem value='default' disabled >
                                <div className='text-[#969696] opacity-30'>
                                    Select disbursement time
                                </div>
                            </MenuItem>
                            <MenuItem value="Immediately">Immediately</MenuItem>
                            <MenuItem value="Within 1 Week">Within 1 Week</MenuItem>
                            <MenuItem value="Within 2 Weeks">Within 2 Weeks</MenuItem>
                        </TextField>
                    </div>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button type="button" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                        <div className='text-gradient font-bold'>
                            Back
                        </div>
                    </button>
                    <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary">
                        Submit
                    </button>
                </div>
            </div>
        </form>
    );
};

export default YourLoanPriorityStep;
