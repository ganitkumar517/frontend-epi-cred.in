import React, { useEffect, useMemo, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { SelectChangeEvent } from '@mui/material';
import { TextField, Select, MenuItem, FormControl } from '@mui/material';
import ResultDialog from './ResultDialog';

// Conditional validation schema using Yup
const validationSchema = Yup.object({
  loanAmount: Yup.number().required('Loan Amount is required').positive('Loan Amount must be positive'),
  loanType: Yup.string().required('Loan Type is required'),
  loanTenure: Yup.number().required('Loan Tenure is required').positive('Loan Tenure must be positive').min(1, 'Loan Tenure must be greater than 1 years')
    .max(20, 'Loan Tenure must be less than 20 years'),
  coApplicantIncome: Yup.number().positive('Income must be positive').required('Co-applicant Income is required'),
  collateralType: Yup.string().when('loanType', {
    is: 'Secured',
    then: (schema) => schema.required('Collateral Type is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  collateralValue: Yup.number().when('loanType', {
    is: 'Secured',
    then: (schema) => schema.positive('Collateral Value must be positive').required('Collateral Value is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  coApplicantCibilScore: Yup.number()
    .required('Co-applicant CIBIL Score is required')
    .positive('CIBIL Score must be positive')
    .min(300, 'CIBIL Score cannot be less than 300')
    .max(900, 'CIBIL Score cannot exceed 900'),
});

interface FinancialDetailsFormValues {
  loanAmount: string;
  loanType: string;
  loanTenure: string;
  coApplicantIncome: string;
  collateralType: string;
  collateralValue: number;
  coApplicantCibilScore: string;

}

const FinancialDetails = ({
  onNext,
  details,
  setDetails,
  result,
}: {
  onNext: () => void;
  details: any;
  setDetails: any;
  result: number;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loanType, setLoanType] = useState<string | null>(null);

  const initialValues = useMemo(() => {
    const defaultValues = {
      loanAmount: '',
      loanType: '',
      loanTenure: '',
      coApplicantIncome: '',
      collateralType: '',
      collateralValue: '',
      coApplicantCibilScore: '',
    };
    return details ? details : defaultValues;
  }, [details]);

  const formik = useFormik<FinancialDetailsFormValues>({
    initialValues: initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      onNext();
      setIsOpen(true);
    },
  });

  useEffect(() => {
    setDetails((prev: any) => ({
      ...prev,
      ...formik.values,
    }));
  }, [formik.values]);

  const handleLoanTypeChange = (event: SelectChangeEvent) => {
    const selectedType = event.target.value as string;
    setLoanType(selectedType);
    formik.setFieldValue('loanType', selectedType);
  };

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col items-center">
      <div className="flex flex-col sm:flex-row gap-6 lg:gap-40 py-4 w-full max-w-4xl">
        <div className="flex flex-col gap-6 w-full">
          {/* Loan Amount */}
          <FormControl fullWidth variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">Loan Amount <span className='text-red-500'>*</span></label>
            <TextField
              fullWidth
              id="loanAmount"
              name="loanAmount"
              placeholder="Loan Amount"
              type="text"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg outline-none "
              value={formik.values.loanAmount
                ? new Intl.NumberFormat('en-IN').format(Number(formik.values.loanAmount)) 
                : ''}
              onChange={(e) => {
                const rawValue = e.target.value.replace(/,/g, '');
                if (!isNaN(Number(rawValue))) {
                  formik.setFieldValue('loanAmount', rawValue);
                }
              }}
              error={formik.touched.loanAmount && Boolean(formik.errors.loanAmount)}
            />
            {formik.touched.loanAmount && formik.errors.loanAmount && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.loanAmount}</p>
            )}
          </FormControl>

          {/* Loan Type */}
          <FormControl fullWidth variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">Loan Type <span className='text-red-500'>*</span></label>
            <Select
              labelId="loanType-label"
              id="loanType"
              name="loanType"
              className="bg-gray-50  text-[#3A3A3A] text-base !rounded-lg outline-none px-2"
              value={formik.values.loanType}
              onChange={handleLoanTypeChange}
              error={formik.touched.loanType && Boolean(formik.errors.loanType)}
              displayEmpty
            >
              <MenuItem value="" disabled>
                <em>Select Loan Type</em>
              </MenuItem>
              <MenuItem value="Secured">Secured</MenuItem>
              <MenuItem value="Unsecured">Unsecured</MenuItem>
            </Select>
            {formik.touched.loanType && formik.errors.loanType && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.loanType}</p>
            )}
          </FormControl>

          {/* Collateral Value */}
          {loanType === 'Secured' && (
            <FormControl fullWidth variant="outlined">
              <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">Collateral Value <span className='text-red-500'>*</span></label>
              <TextField
                fullWidth
                id="collateralValue"
                name="collateralValue"
                placeholder="Collateral Value"
                type="text"
                variant="outlined"
                className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg outline-none "
                value={formik.values.collateralValue
                  ? new Intl.NumberFormat('en-IN').format(Number(formik.values.collateralValue)) 
                  : ''}
                onChange={(e) => {
                  const rawValue = e.target.value.replace(/,/g, '');
                  if (!isNaN(Number(rawValue))) {
                    formik.setFieldValue('collateralValue', rawValue);
                  }
                }}
                error={formik.touched.collateralValue && Boolean(formik.errors.collateralValue)}
              />
              {formik.touched.collateralValue && formik.errors.collateralValue && (
                <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.collateralValue}</p>
              )}
            </FormControl>
          )}

          {/* Collateral Type */}
          {loanType === 'Secured' && (
            <FormControl fullWidth variant="outlined">
              <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">Collateral Type <span className='text-red-500'>*</span></label>
              <Select
                labelId="collateralType-label"
                id="collateralType"
                name="collateralType"
                className="bg-gray-50 text-[#3A3A3A] text-base !rounded-lg outline-none px-2"
                value={formik.values.collateralType}
                onChange={formik.handleChange}
                error={formik.touched.collateralType && Boolean(formik.errors.collateralType)}
                displayEmpty
              >
                <MenuItem value="" disabled>
                  <em>Select Collateral Type</em>
                </MenuItem>
                <MenuItem value="property">Property</MenuItem>
                <MenuItem value="gold">Gold</MenuItem>
                <MenuItem value="fd">FD</MenuItem>
              </Select>
              {formik.touched.collateralType && formik.errors.collateralType && (
                <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.collateralType}</p>
              )}
            </FormControl>
          )}
        </div>

        <div className="flex flex-col gap-6 w-full">
          {/* Loan Tenure */}
          <FormControl fullWidth variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
              Loan Tenure (in years) <span className='text-red-500'>*</span>
            </label>
            <TextField
              fullWidth
              id="loanTenure"
              name="loanTenure"
              placeholder="Loan Tenure (1-20 years)"
              type="number"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg outline-none"
              value={formik.values.loanTenure}
              onChange={(e) => {
                formik.setFieldValue('loanTenure', e.target.value);
              }}

              error={formik.touched.loanTenure && Boolean(formik.errors.loanTenure)}
            />
            {formik.touched.loanTenure && formik.errors.loanTenure && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.loanTenure}</p>
            )}
          </FormControl>

          {/* Co-applicant Income */}
          {(loanType === 'Unsecured' || loanType === 'Secured') && (
  <FormControl fullWidth variant="outlined">
    <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
      Co-applicant Income (Monthly) <span className='text-red-500'>*</span>
    </label>
    <TextField
      fullWidth
      id="coApplicantIncome"
      name="coApplicantIncome"
      placeholder="Co-applicant Income"
      type="text"
      variant="outlined"
      className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg outline-none"
      value={formik.values.coApplicantIncome
        ? new Intl.NumberFormat('en-IN').format(Number(formik.values.coApplicantIncome)) 
        : ''}
      onChange={(e) => {
        const rawValue = e.target.value.replace(/,/g, '');
        if (!isNaN(Number(rawValue))) {
          formik.setFieldValue('coApplicantIncome', rawValue);
        }
      }}
      error={formik.touched.coApplicantIncome && Boolean(formik.errors.coApplicantIncome)}
    />
    {formik.touched.coApplicantIncome && formik.errors.coApplicantIncome && (
      <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.coApplicantIncome}</p>
    )}
  </FormControl>
)}


          {(loanType === 'Unsecured' || loanType === 'Secured') && (
            <FormControl fullWidth variant="outlined">
              <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">Co-applicant CIBIL Score <span className='text-red-500'>*</span></label>
              <TextField
                fullWidth
                id="coApplicantCibilScore"
                name="coApplicantCibilScore"
                placeholder="Co-applicant CIBIL Score"
                type="number"
                variant="outlined"
                className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base !rounded-lg outline-none "
                value={formik.values.coApplicantCibilScore || ''}
                onChange={formik.handleChange}
                error={formik.touched.coApplicantCibilScore && Boolean(formik.errors.coApplicantCibilScore)}
              />
              {formik.touched.coApplicantCibilScore && formik.errors.coApplicantCibilScore && (
                <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.coApplicantCibilScore}</p>
              )}
            </FormControl>
          )}
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button
          className="shin bg-custom-effect p-2 w-[310px] text-xl rounded-10 mt-16 text-white font-bold   hover:scale-105 transition-custom"
          type='submit'
        >
          Submit
        </button>
      </div>

      <ResultDialog value={result ?? 0} isOpen={isOpen} setIsOpen={setIsOpen} />

      <style>{`
      .MuiInputBase-root.MuiOutlinedInput-root {
        border-radius: 8px;
      }
      `}</style></form>
  );
};

export default FinancialDetails;
