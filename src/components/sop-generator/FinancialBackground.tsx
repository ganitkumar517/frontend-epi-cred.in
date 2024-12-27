'use client';

import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const FinancialBackground = ({ onNext, onPrevious, setData, data }: { onNext: () => void; onPrevious: () => void, setData: any, data: any }) => {
  const formik = useFormik({
    initialValues: {
      financialChallenges: data?.FinancialBackground?.financialChallenges || '',
      managementStrategies: data?.FinancialBackground?.managementStrategies || '',
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      financialChallenges: Yup.string().required('Required'),
      managementStrategies: Yup.string().when('financialChallenges', {
        is: 'Yes',
        then: (schema) =>
          schema.required('Required'),
        otherwise: (schema) =>
          schema.notRequired(),
      }),
    }),
    onSubmit: (values) => {
      setData((prev: any) => ({
        ...prev,
        FinancialBackground: { ...values },
      }));

      onNext();
    },
  });

  return (
    <div className="py-10 px-4 md:px-16 lg:px-32 max-w-full">
      <div className="flex flex-col items-center gap-6 md:flex-row md:gap-24 md:justify-center">
        <h1 className="text-2xl md:text-4xl text-[#020238] font-bold text-center md:text-left">
          Financial Background & Challenges
        </h1>
        <p className="text-[#DA00FF] text-sm md:text-base font-semibold">
          Step 4 <span className="text-[#E6E6E6]">of 10</span>
        </p>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div
          className="py-7 rounded-2xl w-full max-w-[900px] mx-auto mt-8 px-6 md:px-14"
          style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}
        >
          <div className="py-5">
            <label className="block mb-6 text-base font-semibold text-[#02347D]">
              Have you faced financial challenges in pursuing your education?<span className="text-red-700">*</span>
            </label>
            <select
              name="financialChallenges"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.financialChallenges}
              className={`border border-gray-300 text-[#969696] text-base block w-full h-[50px] outline-none px-3 rounded-xl ${
                formik.touched.financialChallenges && formik.errors.financialChallenges ? 'border-red-500' : ''
              }`}
            >
              <option value="" disabled>
                Select Yes/No
              </option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            {formik.touched.financialChallenges && formik.errors.financialChallenges && (
              <div className="text-red-500 text-sm">{formik.errors.financialChallenges as string}</div>
            )}
          </div>
          {formik.values.financialChallenges === 'Yes' && (
            <div className="py-5">
              <label className="block mb-6 text-base font-semibold text-[#02347D]">
                If yes, how did you manage or overcome them?
              </label>
              <select
                name="managementStrategies"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.managementStrategies}
                className={`border border-gray-300 text-[#969696] text-base block w-full h-[50px] outline-none px-3 rounded-xl ${
                  formik.touched.managementStrategies && formik.errors.managementStrategies ? 'border-red-500' : ''
                }`}
              >
                <option value="" disabled>
                  Select an option
                </option>
                <option value="Scholarships">Scholarships</option>
                <option value="Part-time Jobs">Part-time Jobs</option>
                <option value="Loans">Loans</option>
                <option value="Family Support">Family Support</option>
              </select>
              {formik.touched.managementStrategies && formik.errors.managementStrategies && (
                <div className="text-red-500 text-sm">{formik.errors.managementStrategies as string}</div>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col md:flex-row justify-between mt-8 gap-4 px-6 md:px-32">
          <button
            type="button"
            className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
            onClick={onPrevious}
          >
            <div className="text-gradient">Back</div>
          </button>
          <button
            type="submit"
            className="shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default FinancialBackground;
