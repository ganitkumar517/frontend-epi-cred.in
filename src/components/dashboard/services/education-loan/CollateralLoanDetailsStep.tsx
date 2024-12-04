// components/steps/CollateralLoanDetailsStep.tsx
'use client'
import React from 'react';
import { TextField, Button, MenuItem } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface CollateralLoanDetailsProps {
    formik: any;
    handleNext: () => void;
    handleBack: () => void;
}

const CollateralLoanDetailsStep: React.FC<CollateralLoanDetailsProps> = ({ formik, handleNext, handleBack }) => {
    return (
        <form className='detailForm ' onSubmit={formik.handleSubmit}>
            <div className="flex flex-col space-y-4">
                <div className="flex flex-wrap gap-4">
                    <div className='grid md:grid-cols-2 gap-4'>
                        <div className='w-full h-20'>
                            <label htmlFor="collateralType">Collateral Type</label>
                            <TextField
                                id="collateralType"
                                name="collateralType"
                                placeholder="Select Collateral Type"
                                fullWidth
                                value={formik.values.collateralType || 'default'}
                                select
                                onChange={formik.handleChange}
                                error={formik.touched.collateralType && Boolean(formik.errors.collateralType)}
                                helperText={formik.touched.collateralType && formik.errors.collateralType}
                                inputProps={{
                                    'aria-label': 'collateralType',
                                }}
                            >
                                <MenuItem value='default' disabled >
                                    <div className='text-[#757575] opacity-30'>
                                        Select Collateral Type
                                    </div>
                                </MenuItem>
                                <MenuItem value="Residential">Residential</MenuItem>
                                <MenuItem value="Commercial">Commercial</MenuItem>
                                <MenuItem value="Plot">Plot</MenuItem>
                                <MenuItem value="Fixed Deposit">Fixed Deposit</MenuItem>
                                <MenuItem value="Others">Others</MenuItem>
                            </TextField>
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="collateralValue">Collateral Value (in INR)</label>
                            <TextField
                                id="collateralValue"
                                name="collateralValue"
                                placeholder="Enter Collateral Value"
                                fullWidth
                                type="number"
                                value={formik.values.collateralValue}
                                onChange={formik.handleChange}
                                error={formik.touched.collateralValue && Boolean(formik.errors.collateralValue)}
                                helperText={formik.touched.collateralValue && formik.errors.collateralValue}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="collateralPincode">Collateral Pincode (Where is the property located?)</label>
                            <TextField
                                id="collateralPincode"
                                name="collateralPincode"
                                placeholder="Enter Pincode"
                                fullWidth
                                type="number"
                                value={formik.values.collateralPincode}
                                onChange={formik.handleChange}
                                error={formik.touched.collateralPincode && Boolean(formik.errors.collateralPincode)}
                                helperText={formik.touched.collateralPincode && formik.errors.collateralPincode}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="existingLoan">Do you have an existing loan on the collateral?</label>
                            <TextField
                                id="existingLoan"
                                name="existingLoan"
                                fullWidth
                                select
                                value={formik.values.existingLoan}
                                onChange={formik.handleChange}
                                error={formik.touched.existingLoan && Boolean(formik.errors.existingLoan)}
                                helperText={formik.touched.existingLoan && formik.errors.existingLoan}
                                inputProps={{
                                    'aria-label': 'existing-loan',
                                }}
                            >
                                <MenuItem value="Yes">Yes</MenuItem>
                                <MenuItem value="No">No</MenuItem>
                            </TextField>
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantName">Co-applicant Name</label>
                            <TextField
                                id="coApplicantName"
                                name="coApplicantName"
                                placeholder="Enter Co-applicant Name"
                                fullWidth
                                value={formik.values.coApplicantName}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantName && Boolean(formik.errors.coApplicantName)}
                                helperText={formik.touched.coApplicantName && formik.errors.coApplicantName}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantRelation">Co-applicant Relation</label>
                            <TextField
                                id="coApplicantRelation"
                                name="coApplicantRelation"
                                fullWidth
                                select
                                value={formik.values.coApplicantRelation || 'default'}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantRelation && Boolean(formik.errors.coApplicantRelation)}
                                helperText={formik.touched.coApplicantRelation && formik.errors.coApplicantRelation}
                                inputProps={{
                                    'aria-label': 'Co-applicant-Relation',
                                }}
                            >
                                <MenuItem value='default' disabled >
                                    <div className='text-[#757575] opacity-30'>
                                        Select Co-applicant Relation
                                    </div>
                                </MenuItem>
                                <MenuItem value="Father">Father</MenuItem>
                                <MenuItem value="Mother">Mother</MenuItem>
                                <MenuItem value="Brother">Brother</MenuItem>
                                <MenuItem value="Uncle">Uncle</MenuItem>
                            </TextField>
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantEmployment">Is your co-applicant Salaried or Self Employed?</label>
                            <TextField
                                id="coApplicantEmployment"
                                name="coApplicantEmployment"
                                fullWidth
                                value={String(formik.values.coApplicantEmployment)}
                                select
                                onChange={(e) => {
                                    formik.setFieldValue("coApplicantEmployment", e.target.value === "true");
                                }}
                                error={formik.touched.coApplicantEmployment && Boolean(formik.errors.coApplicantEmployment)}
                                helperText={formik.touched.coApplicantEmployment && formik.errors.coApplicantEmployment}
                                inputProps={{
                                    'aria-label': 'coApplicantEmployment',
                                }}
                            >
                                <MenuItem value='default' disabled >
                                    <div className='text-[#757575] opacity-30'>
                                        Select Option
                                    </div>
                                </MenuItem>
                                <MenuItem value="true">Salaried</MenuItem>
                                <MenuItem value="false">Self Employed</MenuItem>
                            </TextField>
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantPhone">Co-applicant Phone Number</label>
                            <TextField
                                id="coApplicantPhone"
                                name="coApplicantPhone"
                                placeholder="Enter Phone Number"
                                fullWidth
                                type="text"
                                value={formik.values.coApplicantPhone}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantPhone && Boolean(formik.errors.coApplicantPhone)}
                                helperText={formik.touched.coApplicantPhone && formik.errors.coApplicantPhone}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantProfession">Co-applicant Profession</label>
                            <TextField
                                id="coApplicantProfession"
                                name="coApplicantProfession"
                                placeholder="Enter Profession"
                                fullWidth
                                value={formik.values.coApplicantProfession}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantProfession && Boolean(formik.errors.coApplicantProfession)}
                                helperText={formik.touched.coApplicantProfession && formik.errors.coApplicantProfession}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantPAN">Co-applicant PAN Number</label>
                            <TextField
                                id="coApplicantPAN"
                                name="coApplicantPAN"
                                placeholder="Enter PAN Number"
                                fullWidth
                                value={formik.values.coApplicantPAN}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantPAN && Boolean(formik.errors.coApplicantPAN)}
                                helperText={formik.touched.coApplicantPAN && formik.errors.coApplicantPAN}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantIncome">Co-applicant monthly income in INR?</label>
                            <TextField
                                id="coApplicantIncome"
                                name="coApplicantIncome"
                                placeholder="Enter Monthly Income"
                                fullWidth
                                type="number"
                                value={formik.values.coApplicantIncome}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantIncome && Boolean(formik.errors.coApplicantIncome)}
                                helperText={formik.touched.coApplicantIncome && formik.errors.coApplicantIncome}
                            />
                        </div>
                        <div className='w-full h-20'>
                            <label htmlFor="coApplicantPincode">Co-applicant Pincode</label>
                            <TextField
                                id="coApplicantPincode"
                                name="coApplicantPincode"
                                placeholder="Enter Pincode"
                                type="number"
                                fullWidth
                                value={formik.values.coApplicantPincode}
                                onChange={formik.handleChange}
                                error={formik.touched.coApplicantPincode && Boolean(formik.errors.coApplicantPincode)}
                                helperText={formik.touched.coApplicantPincode && formik.errors.coApplicantPincode}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex justify-between lg:justify-end space-x-4 mt-6 py-10">
                    <button type="button" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                        <div className='text-gradient font-bold'>
                            Back
                        </div>
                    </button>
                    <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary" onClick={handleNext}>
                        Next
                    </button>
                </div>
            </div>
        </form>
    );
};

export default CollateralLoanDetailsStep;
