import React, { useMemo, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Select, MenuItem, InputLabel, FormControl, Button } from '@mui/material';
import ResultDialog from './ResultDialog';

// Validation schema using Yup
const validationSchema = Yup.object({
  loanAmount: Yup.number().required('Loan Amount is required').positive('Loan Amount must be positive'),
  loanType: Yup.string().required('Loan Type is required'),
  loanTenure: Yup.number().required('Loan Tenure is required').positive('Loan Tenure must be positive'),
  coApplicantIncome: Yup.number().positive('Income must be positive'),
  collateralType: Yup.string().required('Collateral Type is required'),
  collateralValue: Yup.number().positive('Loan Amount must be positive'),
});

interface FinancialDetailsFormValues {
  loanAmount: string;
  loanType: string;
  loanTenure: string;
  coApplicantIncome: string;
  collateralType: string;
  collateralValue: number;
}

const FinancialDetails = ({ onNext, details, setDetails, result }: { onNext: () => void, details: any, setDetails: any, result: number }) => {
  const [isOpen, setIsOpen] = useState(false)

  const initialValues = useMemo(() => {
    const defaultValues = {
      loanAmount: '',
      loanType: '',
      loanTenure: '',
      coApplicantIncome: '',
      collateralType: '',
      collateralValue: '',
    };
    return details ? details : defaultValues;
  }, [details]);

  const formik = useFormik<FinancialDetailsFormValues>({
    initialValues: initialValues,
    validationSchema,
    onSubmit: (values) => {
      setDetails((prev: any) => ({
        ...prev,
        ...values,
      }))
      onNext();
      setIsOpen(true)
    },
  });
  console.log(isOpen, "this is open ")

  return (
    <form onSubmit={formik.handleSubmit} className='flex flex-col items-center'>
      <div className='flex gap-56'>
        <div className='flex flex-col gap-6 py-4'>
          {/* Loan Amount */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Loan Amount</label>
            <TextField
              fullWidth
              id="loanAmount"
              name="loanAmount"
              placeholder="Loan Amount"
              type='number'
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg  block w-[350px] outline-none px-2"
              value={formik.values.loanAmount || ''}
              onChange={formik.handleChange}
              error={formik.touched.loanAmount && Boolean(formik.errors.loanAmount)}
            />
            {formik.touched.loanAmount && formik.errors.loanAmount && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.loanAmount}</p>
            )}
          </FormControl>
          {/* Loan Type */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Loan Type</label>
            <Select
              labelId="loanType-label"
              id="loanType"
              name="loanType"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg  block w-[350px] h-[56px] outline-none px-2"
              value={formik.values.loanType}
              onChange={formik.handleChange}
              placeholder="Loan Type"
              error={formik.touched.loanType && Boolean(formik.errors.loanType)}
              displayEmpty
            >
              <MenuItem value="" disabled><em>Select Loan Type</em></MenuItem>
              <MenuItem value="Secured">Secured</MenuItem>
              <MenuItem value="Unsecured">Unsecured</MenuItem>
            </Select>
            {formik.touched.loanType && formik.errors.loanType && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.loanType}</p>
            )}
          </FormControl>

          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">collateral Value</label>
            <TextField
              fullWidth
              id="collateralValue"
              name="collateralValue"
              placeholder="collateral Value"
              variant="outlined"
              type="number"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg  block w-[350px] outline-none px-2"
              value={formik.values.collateralValue || ''}
              onChange={formik.handleChange}
              error={formik.touched.collateralValue && Boolean(formik.errors.collateralValue)}
            />
            {formik.touched.collateralValue && formik.errors.collateralValue && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.collateralValue}</p>
            )}
          </FormControl>
        </div>

        <div className='flex flex-col gap-6 py-4'>
          {/* Loan Tenure */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Loan Tenure</label>
            <TextField
              fullWidth
              id="loanTenure"
              name="loanTenure"
              placeholder="Loan Tenure"
              type='number'
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg  block w-[350px] outline-none px-2"
              value={formik.values.loanTenure}
              onChange={formik.handleChange}
              error={formik.touched.loanTenure && Boolean(formik.errors.loanTenure)}
            />
            {formik.touched.loanTenure && formik.errors.loanTenure && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.loanTenure}</p>
            )}
          </FormControl>
          {/* Co-applicant Income */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Co-applicant Income</label>
            <TextField
              fullWidth
              id="coApplicantIncome"
              name="coApplicantIncome"
              placeholder="Co-applicant Income"
              variant="outlined"
              type='number'
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg  block w-[350px] outline-none px-2"
              value={formik.values.coApplicantIncome || ''}
              onChange={formik.handleChange}
              error={formik.touched.coApplicantIncome && Boolean(formik.errors.coApplicantIncome)}
            />
            {formik.touched.coApplicantIncome && formik.errors.coApplicantIncome && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.coApplicantIncome}</p>
            )}
          </FormControl>

          {/* Collateral Type */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Collateral Type</label>
            <Select
              labelId="collateralType-label"
              id="collateralType"
              name="collateralType"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg  block w-[350px] h-[56px] outline-none px-2"
              value={formik.values.collateralType}
              onChange={formik.handleChange}
              placeholder='Collateral Type'
              error={formik.touched.collateralType && Boolean(formik.errors.collateralType)}
              displayEmpty
            >
              <MenuItem value="" disabled>
                <em>Select Collateral Type</em> {/* Placeholder option */}
              </MenuItem>
              <MenuItem value="property">Property</MenuItem>
              <MenuItem value="gold">Gold</MenuItem>
              <MenuItem value="fd">FD</MenuItem>
            </Select>
            {formik.touched.collateralType && formik.errors.collateralType && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.collateralType}</p>
            )}
          </FormControl>
        </div>
      </div>
      <button
        className="shin bg-custom-effect p-2 w-[310px] text-xl rounded-10 mt-16  text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
        type='submit'
      >
        Submit
      </button>
      <ResultDialog value={result ?? 0} isOpen={isOpen} setIsOpen={setIsOpen}></ResultDialog>
      <style>{`
      .MuiInputBase-root.MuiOutlinedInput-root{
       border-radius:8px;
      }
      `}</style>
    </form>
  );
};

export default FinancialDetails;
