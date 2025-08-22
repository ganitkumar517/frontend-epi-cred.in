"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import SopEditor from "./SopEditor";

const FutureGoals = ({
  onPrevious,
  setData,
  data,
}: {
  onPrevious: () => void;
  setData: any;
  data: any;
}) => {
  const [showSopEditor, setShowSopEditor] = useState(false);

  const formik = useFormik({
    initialValues: {
      careerGoal: data.careerGoal || "",
    },
    validationSchema: Yup.object({
      careerGoal: Yup.string().required("This field is required"),
    }),
    onSubmit: (values) => {
      // Update the data with form values
      setData({ ...data, ...values });
      // Navigate to the next step (if applicable)
      setShowSopEditor(true);
    },
  });

  const handleShowResults = () => {
    if (formik.isValid) {
      formik.handleSubmit();
    }
  };

  if (showSopEditor) {
    return <SopEditor data={data} onBack={() => setShowSopEditor(false)} />;
  }

  return (
    <div className="py-16 px-4 md:px-8">
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-24">
        <h1 className="text-2xl md:text-4xl text-[#020238] font-bold">
          Future Goals
        </h1>
        <p className="text-[#DA00FF] text-sm md:text-base pt-3 font-semibold">
          Step 10 <span className="text-[#E6E6E6]">of 10</span>
        </p>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div
          className="py-7 rounded-2xl w-full max-w-[900px] mx-auto mt-8 px-6 md:px-14"
          style={{ boxShadow: "0px 8px 32px 0px rgba(68, 121, 206, 0.16)" }}
        >
          <div className="py-5 h-auto md:h-36">
            <label className="block mb-3 md:mb-6 text-sm md:text-base font-sarabun font-semibold text-[#02347D]">
              What are your career goals after completing this program?
              <span className="text-red-700">*</span>
            </label>
            <select
              id="careerGoal"
              name="careerGoal"
              value={formik.values.careerGoal}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border border-gray-300 text-[#969696] text-sm md:text-base block w-full lg:w-[700px] h-[50px] outline-none px-2 rounded-2xl"
            >
              <option value="">Select an option</option>
              <option value="Research">Research</option>
              <option value="Industry">Industry</option>
              <option value="Academics">Academics</option>
              <option value="Other">Other</option>
            </select>
            {formik.touched.careerGoal && formik.errors.careerGoal && (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.careerGoal as string}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row-reverse justify-between mt-8 md:gap-16 gap-4 px-6 md:px-32">
          <button
            type="button"
            className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom md:order-1 order-2"
            onClick={onPrevious}
          >
            <div className="text-gradient">Back</div>
          </button>
          <button
            type="button"
            className="p-2 w-full md:w-[180px] rounded-10 bg-custom-effect text-white font-bold hover:scale-105 transition-custom"
            onClick={handleShowResults}
          >
            Show Results
          </button>
        </div>
      </form>
    </div>
  );
};

export default FutureGoals;
