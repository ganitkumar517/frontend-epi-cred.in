'use client';

import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Delete from '../../../public/tools/delete.svg';
import AddIcon from '@mui/icons-material/Add';
import Image from 'next/image';

const Projects = ({ onNext, onPrevious, setData, data }: { onNext: () => void; onPrevious: () => void, setData: any, data: any }) => {
  const formik = useFormik({
    initialValues: {
      significantProjects: data?.projectDetails?.significantProjects || '',
      projectDescription: '',
      projects: data?.projectDetails?.projects || [],
    },
    validationSchema: Yup.object({
      significantProjects: Yup.string().required('Required'),
      projectDescription: Yup.string().when('significantProjects', {
        is: 'Yes',
        then: (schema) =>
          schema.test(
            'at-least-one-project',
            'At least one project description is required',
            function () {
              const { projects, projectDescription } = this.parent;
              return (projectDescription?.trim() || '') !== '' || (projects && projects.length > 0);
            }
          ),
      }),
    }),
    
    enableReinitialize: true,
    onSubmit: (values) => {
      setData((prev: any) => ({
        ...prev,
        projectDetails: { ...values },
      }));
      onNext();
    },
  });

  const addProject = () => {
    if (formik.values.projectDescription.trim()) {
      formik.setFieldValue('projects', [...formik.values.projects, formik.values.projectDescription.trim()]);
      formik.setFieldValue('projectDescription', '');
    }
  };

  const deleteProject = (index: number) => {
    const updatedProjects = formik.values.projects.filter((_: any, i: number) => i !== index);
    formik.setFieldValue('projects', updatedProjects);
  };

  return (
    <div className="py-10 px-4 md:px-16 lg:px-32 max-w-full">
      <div className="flex flex-col items-center sm:flex-row justify-center gap-8 sm:gap-24">
        <h1 className="text-2xl sm:text-4xl text-[#020238] font-bold text-center sm:text-left">Project and Research Development</h1>
        <p className="text-[#DA00FF] text-sm sm:text-base font-semibold">Step 3 <span className="text-[#E6E6E6]">of 10</span></p>
      </div>
      <div className="py-7 rounded-2xl w-full md:max-w-[900px] mx-auto mt-8 px-6 sm:px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
        <form onSubmit={formik.handleSubmit}>
          <div className="py-5 h-36">
            <label className="block mb-3 text-base font-semibold text-[#02347D]">
              Have you completed any significant projects? <span className="text-red-700">*</span>
            </label>
            <select
              name="significantProjects"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.significantProjects}
              className={`border border-gray-300 text-[#969696] text-base block w-full h-[50px] outline-none px-2 rounded-xl ${formik.touched.significantProjects && formik.errors.significantProjects ? 'border-red-500' : ''}`}
            >
              <option value="" disabled>Select Yes/No</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            {formik.touched.significantProjects && formik.errors.significantProjects && (
              <div className="text-red-500 text-sm">{formik.errors.significantProjects as string}</div>
            )}
          </div>
          {formik.values.significantProjects === 'Yes' && (
            <>
              <div className="pt-3">
                {formik.values.projects.length > 0 && (
                  <ul className="list-disc list-inside">
                    {formik.values.projects.map((project: any, index: number) => (
                      <li key={index} className="flex items-center mb-2">
                        <span className="flex-grow border border-[#E6E6E6] py-3 px-2 mr-3 rounded-xl">{project}</span>
                        <Image
                          src={Delete}
                          alt="delete"
                          onClick={() => deleteProject(index)}
                          className="cursor-pointer"
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <input
                  type="text"
                  name="projectDescription"
                  value={formik.values.projectDescription}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Eg: Created a web app to predict traffic."
                  className={`p-2 w-full h-[50px] border border-[#E6E6E6] rounded-xl ${formik.touched.projectDescription && formik.errors.projectDescription ? 'border-red-500' : ''}`}
                />
                {formik.touched.projectDescription && formik.errors.projectDescription && (
                  <div className="text-red-500 text-sm">{formik.errors.projectDescription as string}</div>
                )}
              </div>
              <button
                type="button"
                onClick={addProject}
                className="bg-[#91EB8F] text-[#3A3A3A] px-4 py-2 rounded-md font-semibold flex items-center gap-2"
              >
                <AddIcon />
                Add Project
              </button>
            </>
          )}
          {formik.touched.projects && formik.errors.projects && (
            <div className="text-red-500 text-sm mt-3">{formik.errors.projects as string}</div>
          )}
          <div className="flex flex-col md:flex-row gap-6 justify-between mt-8 sm:px-32">
            <button
              type="button"
              className="shin bg-white border-gradient p-2 w-full sm:w-[180px] rounded-lg text-gradient font-bold hover:scale-105 transition-custom"
              onClick={onPrevious}
            >
              <div className="text-gradient">Back</div>
            </button>
            <button
              type="submit"
              className="shin bg-custom-effect p-2 w-full sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Projects;
