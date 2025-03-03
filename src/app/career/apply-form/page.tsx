"use client";

import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useSubmitApplicationMutation } from "@/store/api/homeApi";
import * as Yup from "yup";
import React from "react";

const ApplyForm = () => {
  const [submitApplication] = useSubmitApplicationMutation();

  const initialValues = {
    resume: "",
    fullName: "",
    email: "",
    currentLocation: "",
    currentCompany: "",
    linkedInUrl: "",
    githubUrl: "",
    portfolioUrl: "",
    college: "",
    currentCtc: "",
    expectedCtc: "",
    noticePeriod: "",
    experienceMonths: "",
    willingToComeToOffice: "",
  };

  const validationSchema = Yup.object({
    resume: Yup.mixed().required("Resume is required"),
    fullName: Yup.string().required("Full name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    currentCompany: Yup.string().required("Current Company is required"),
    currentLocation: Yup.string().required("Current location is required"),
    linkedInUrl: Yup.string()
      .url("Invalid URL")
      .required("LinkedIn URL is required"),
    githubUrl: Yup.string(),
    portfolioUrl: Yup.string(),
    college: Yup.string().required("This field is required"),
    currentCtc: Yup.number(),
    expectedCtc: Yup.number(),
    noticePeriod: Yup.string(),
    experienceMonths: Yup.number()
      .typeError("Experience must be a number")
      .positive("Experience must be a positive number")
      .integer("Experience must be in whole months")
      .required("Experience is required"),
    willingToComeToOffice: Yup.boolean().required("This field is required"),
  });

  const handleSubmit = async (
    values: typeof initialValues,
    { resetForm }: any
  ) => {
    try {
      const formData = new FormData();
      formData.append("resume", values?.resume);
      formData.append("fullName", values.fullName);
      formData.append("email", values.email);
      formData.append("currentLocation", values.currentLocation);
      formData.append("currentCompany", values.currentCompany);
      formData.append("linkedInUrl", values.linkedInUrl);
      formData.append("githubUrl", values.githubUrl);
      formData.append("portfolioUrl", values.portfolioUrl);
      formData.append("college", values.college);
      formData.append("currentCtc", values.currentCtc?.toString() || ""); // Ensure number is converted
      formData.append("expectedCtc", values.expectedCtc?.toString() || ""); // Ensure number is converted
      formData.append("noticePeriod", values.noticePeriod || "");
      formData.append("experienceMonths", values.experienceMonths.toString());
      formData.append(
        "willingToComeToOffice",
        values.willingToComeToOffice.toString()
      );

      const response = await submitApplication(formData).unwrap();
      console.log("Application submitted successfully:", response);
      resetForm();
    } catch (error) {
      console.error("Error submitting application:", error);
    }
  };

  return (
    <Nav>
      <head>
                <title>Apply Now – Start Your Career with EpiCred</title>
                <meta
                    name="description"
                    content="Take the next step in your career with EpiCred! Apply now to join our team and help students secure the best education loans for studying in India and abroad."
                />
                <meta
                    property="og:title"
                    content="Apply Now – Start Your Career with EpiCred"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"/>
                <meta
                    property="og:description"
                    content="Take the next step in your career with EpiCred! Apply now to join our team and help students secure the best education loans for studying in India and abroad."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/career/apply-form" />
            </head>
      <div className="max-w-2xl mx-auto p-6 bg-white">
        <h2 className="text-xl font-bold mb-6 text-[#02347D]">
          SUBMIT YOUR APPLICATION
        </h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue }) => (
            <Form className="space-y-8">
              {/* Resume/CV Upload */}
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D]">
                  Resume/CV <span className="text-red-500">*</span>
                </label>

                <input
                  type="file"
                  className="sm:w-3/4  border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  onChange={(event) => {
                    setFieldValue("resume", event.currentTarget.files?.[0]);
                  }}
                />
                <ErrorMessage
                  name="resume"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Full Name */}
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D]">
                  Full name <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="text"
                    name="fullName"
                    placeholder="Enter name here"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D]">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="email"
                    name="email"
                    placeholder="Enter email here"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Current Location */}
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D]">
                  Current location <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="text"
                    name="currentLocation"
                    placeholder="Enter current location"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="currentLocation"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">
                  Current company <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="text"
                    name="currentCompany"
                    placeholder="Enter current company"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="currentLocation"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <h2 className="text-xl font-bold mb-6 text-[#02347D]">
                SOCIAL LINKS
              </h2>

              {/* LinkedIn URL */}
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D]">
                  LinkedIn URL <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="text"
                    name="linkedInUrl"
                    placeholder="Enter LinkedIn URL"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="linkedInUrl"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">Github URL</label>
                <Field
                  type="text"
                  name="githubUrl"
                  placeholder="Enter Github Url"
                  className="sm:w-3/4  border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">
                  Portfolio URL
                </label>
                <Field
                  type="text"
                  name="portfolioUrl"
                  placeholder="Enter Portfolio URL"
                  className="sm:w-3/4  border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <h2 className="text-xl font-bold mb-6 text-[#02347D]">
                GENERIC DETAILS
              </h2>

              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">
                  College <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="text"
                    name="college"
                    placeholder="Enter college Name"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="college"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">Current CTC</label>
                <Field
                  type="text"
                  name="currentCtc"
                  placeholder="Enter Current CTC"
                  className="sm:w-3/4  border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">
                  Expected CTC
                </label>
                <Field
                  type="text"
                  name="expectedCtc"
                  placeholder="Enter expected CTC"
                  className="sm:w-3/4  border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D] ">
                  Notice Period
                </label>
                <Field
                  type="text"
                  name="noticePeriod"
                  placeholder="Enter notice periods"
                  className="sm:w-3/4  border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Experience */}
              <div className="flex sm:flex-row flex-col sm:items-center  sm:gap-24 gap-4">
                <label className="sm:w-1/4  text-[#02347D]">
                  Experience (in months) <span className="text-red-500">*</span>
                </label>
                <div className="sm:w-3/4 ">
                  <Field
                    type="text"
                    name="experienceMonths"
                    placeholder="Enter experience in months"
                    className="w-full border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <ErrorMessage
                    name="experienceMonths"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Willing to come to office */}
              <div className="flex sm:flex-row flex-col sm:items-center sm:gap-24 gap-4">
                <label>
                  <Field
                    type="checkbox"
                    name="willingToComeToOffice"
                    className="px-2"
                  />
                  Willing to come to office
                </label>
                <ErrorMessage
                  name="willingToComeToOffice"
                  component="div"
                  className="error"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center pt-9">
                <button
                  type="submit"
                  className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base  h-10  sm:px-16 px-10 font-bold"
                >
                  Submit Application
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      <Footer />
    </Nav>
  );
};

export default ApplyForm;
