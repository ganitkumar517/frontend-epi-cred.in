import React from 'react';
import { FormikProps } from 'formik';
import { TextField, Button } from '@mui/material';

interface NonCollateralLoanDetailsStepProps {
    formik: FormikProps<any>;
    handleNext: () => void;
    handleBack: () => void;
}

const NonCollateralLoanDetailsStep: React.FC<NonCollateralLoanDetailsStepProps> = ({ formik, handleNext, handleBack }) => {
    return (
        <div>
            <h2>Non-Collateral Loan Details</h2>
            <form onSubmit={formik.handleSubmit}>
                <div>
                    <label htmlFor="coApplicantName">Co-applicant Name</label>
                    <TextField
                        id="coApplicantName"
                        name="coApplicantName"
                        value={formik.values.coApplicantName}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantName && Boolean(formik.errors.coApplicantName)}
                        helperText={formik.touched.coApplicantName && formik.errors.coApplicantName}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantRelation">Co-applicant Relation</label>
                    <TextField
                        id="coApplicantRelation"
                        name="coApplicantRelation"
                        value={formik.values.coApplicantRelation}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantRelation && Boolean(formik.errors.coApplicantRelation)}
                        helperText={formik.touched.coApplicantRelation && formik.errors.coApplicantRelation}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantEmployment">Co-applicant Employment</label>
                    <TextField
                        id="coApplicantEmployment"
                        name="coApplicantEmployment"
                        value={formik.values.coApplicantEmployment}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantEmployment && Boolean(formik.errors.coApplicantEmployment)}
                        helperText={formik.touched.coApplicantEmployment && formik.errors.coApplicantEmployment}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantPhone">Co-applicant Phone Number</label>
                    <TextField
                        id="coApplicantPhone"
                        name="coApplicantPhone"
                        value={formik.values.coApplicantPhone}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantPhone && Boolean(formik.errors.coApplicantPhone)}
                        helperText={formik.touched.coApplicantPhone && formik.errors.coApplicantPhone}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantProfession">Co-applicant Profession</label>
                    <TextField
                        id="coApplicantProfession"
                        name="coApplicantProfession"
                        value={formik.values.coApplicantProfession}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantProfession && Boolean(formik.errors.coApplicantProfession)}
                        helperText={formik.touched.coApplicantProfession && formik.errors.coApplicantProfession}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantPAN">Co-applicant PAN Number</label>
                    <TextField
                        id="coApplicantPAN"
                        name="coApplicantPAN"
                        value={formik.values.coApplicantPAN}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantPAN && Boolean(formik.errors.coApplicantPAN)}
                        helperText={formik.touched.coApplicantPAN && formik.errors.coApplicantPAN}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantIncome">Co-applicant Monthly Income (INR)</label>
                    <TextField
                        id="coApplicantIncome"
                        name="coApplicantIncome"
                        value={formik.values.coApplicantIncome}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantIncome && Boolean(formik.errors.coApplicantIncome)}
                        helperText={formik.touched.coApplicantIncome && formik.errors.coApplicantIncome}
                        fullWidth
                    />
                </div>
                <div>
                    <label htmlFor="coApplicantPincode">Co-applicant Pincode</label>
                    <TextField
                        id="coApplicantPincode"
                        name="coApplicantPincode"
                        value={formik.values.coApplicantPincode}
                        onChange={formik.handleChange}
                        error={formik.touched.coApplicantPincode && Boolean(formik.errors.coApplicantPincode)}
                        helperText={formik.touched.coApplicantPincode && formik.errors.coApplicantPincode}
                        fullWidth
                    />
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <Button type="button" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                        <div className='text-gradient font-bold'>
                            Back
                        </div>
                    </Button>
                    <Button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary" onClick={handleNext}>
                        Submit
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default NonCollateralLoanDetailsStep;
