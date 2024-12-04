import React from 'react';
import { FormikProps } from 'formik';
import { TextField, Button, MenuItem } from '@mui/material';

interface NonCollateralLoanDetailsStepProps {
    formik: FormikProps<any>;
    handleNext: () => void;
    handleBack: () => void;
}

const NonCollateralLoanDetailsStep: React.FC<NonCollateralLoanDetailsStepProps> = ({ formik, handleNext, handleBack }) => {
    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                <div className='grid md:grid-cols-2 gap-4'>
                    <div>
                        <label htmlFor="coApplicantName">Co-applicant Name</label>
                        <TextField
                            id="coApplicantName"
                            name="coApplicantName"
                            placeholder="Enter co-applicant name"
                            value={formik.values.coApplicantName}
                            onChange={formik.handleChange}
                            error={formik.touched.coApplicantName && Boolean(formik.errors.coApplicantName)}
                            helperText={formik.touched.coApplicantName && formik.errors.coApplicantName as string}
                            fullWidth
                        />
                    </div>
                    <div>
                        <label htmlFor="coApplicantRelation">Co-applicant Relation</label>
                        <TextField
                            id="coApplicantRelation"
                            name="coApplicantRelation"
                            placeholder="Enter co-applicant relation"
                            value={formik.values.coApplicantRelation || 'default'}
                            select
                            onChange={formik.handleChange}
                            error={formik.touched.coApplicantRelation && Boolean(formik.errors.coApplicantRelation)}
                            helperText={formik.touched.coApplicantRelation && formik.errors.coApplicantRelation as string}
                            fullWidth
                            inputProps={{
                                'aria-label': 'coApplicantRelation',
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
                    <div>
                        <label htmlFor="coApplicantEmployment">Co-applicant Employment</label>
                        <TextField
                            id="coApplicantEmployment"
                            name="coApplicantEmployment"
                            placeholder="Enter co-applicant employment"
                            value={String(formik.values.coApplicantEmployment)}
                            select
                            onChange={(e) => {
                                formik.setFieldValue("coApplicantEmployment", e.target.value === "true");
                            }}
                            error={formik.touched.coApplicantEmployment && Boolean(formik.errors.coApplicantEmployment)}
                            helperText={formik.touched.coApplicantEmployment && formik.errors.coApplicantEmployment as string}
                            fullWidth
                            inputProps={{
                                'aria-label': 'coApplicantEmployment',
                            }}
                        >
                            <MenuItem value="true">Salaried</MenuItem>
                            <MenuItem value="false">Self Employed</MenuItem>
                        </TextField>
                    </div>
                    <div>
                        <label htmlFor="coApplicantPhone">Co-applicant Phone Number</label>
                        <TextField
                            id="coApplicantPhone"
                            name="coApplicantPhone"
                            placeholder="Enter co-applicant phone number"
                            value={formik.values.coApplicantPhone}
                            onChange={formik.handleChange}
                            type="text"
                            error={formik.touched.coApplicantPhone && Boolean(formik.errors.coApplicantPhone)}
                            helperText={formik.touched.coApplicantPhone && formik.errors.coApplicantPhone as string}
                            fullWidth
                        />
                    </div>
                    <div>
                        <label htmlFor="coApplicantProfession">Co-applicant Profession</label>
                        <TextField
                            id="coApplicantProfession"
                            name="coApplicantProfession"
                            placeholder="Enter co-applicant profession"
                            value={formik.values.coApplicantProfession}
                            onChange={formik.handleChange}
                            error={formik.touched.coApplicantProfession && Boolean(formik.errors.coApplicantProfession)}
                            helperText={formik.touched.coApplicantProfession && formik.errors.coApplicantProfession as string}
                            fullWidth
                        />
                    </div>
                    <div>
                        <label htmlFor="coApplicantPAN">Co-applicant PAN Number</label>
                        <TextField
                            id="coApplicantPAN"
                            name="coApplicantPAN"
                            placeholder="Enter co-applicant PAN number"
                            value={formik.values.coApplicantPAN}
                            onChange={formik.handleChange}
                            error={formik.touched.coApplicantPAN && Boolean(formik.errors.coApplicantPAN)}
                            helperText={formik.touched.coApplicantPAN && formik.errors.coApplicantPAN as string}
                            fullWidth
                        />
                    </div>
                    <div>
                        <label htmlFor="coApplicantIncome">Co-applicant Monthly Income (INR)</label>
                        <TextField
                            id="coApplicantIncome"
                            name="coApplicantIncome"
                            placeholder="Enter co-applicant monthly income"
                            type="text"
                            value={formik.values.coApplicantIncome}
                            onChange={formik.handleChange}
                            error={formik.touched.coApplicantIncome && Boolean(formik.errors.coApplicantIncome)}
                            helperText={formik.touched.coApplicantIncome && formik.errors.coApplicantIncome as string}
                            fullWidth
                        />
                    </div>
                    <div>
                        <label htmlFor="coApplicantPincode">Co-applicant Pincode</label>
                        <TextField
                            id="coApplicantPincode"
                            name="coApplicantPincode"
                            placeholder="Enter co-applicant pincode"
                            type="text"
                            value={formik.values.coApplicantPincode}
                            onChange={formik.handleChange}
                            error={formik.touched.coApplicantPincode && Boolean(formik.errors.coApplicantPincode)}
                            helperText={formik.touched.coApplicantPincode && formik.errors.coApplicantPincode as string}
                            fullWidth
                        />
                    </div>
                </div>

                <div className="flex justify-between lg:justify-end space-x-4 mt-6 py-10">
                    <button type="button" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                        <div className='text-gradient font-bold'>
                            Back
                        </div>
                    </button>
                    <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' onClick={handleNext}>
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NonCollateralLoanDetailsStep;
