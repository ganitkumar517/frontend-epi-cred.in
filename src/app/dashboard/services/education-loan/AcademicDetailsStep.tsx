// components/steps/AcademicDetailsStep.tsx
'use client'
import React from 'react';
import { TextField, Button, MenuItem } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface AcademicDetailsProps {
    formik: any;
    handleNext: () => void;
}

const AcademicDetailsStep: React.FC<AcademicDetailsProps> = ({ formik, handleNext }) => {
    return (
        <form className='detailForm' onSubmit={formik.handleSubmit}>
            <div className="flex flex-col space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className='w-full h-20'>
                        <label htmlFor="previousDegreeMarks">Previous Degree Marks (%)</label>
                        <TextField
                            id="previousDegreeMarks"
                            name="previousDegreeMarks"
                            placeholder="Enter Marks"
                            fullWidth
                            value={formik.values.previousDegreeMarks}
                            onChange={formik.handleChange}
                            error={formik.touched.previousDegreeMarks && Boolean(formik.errors.previousDegreeMarks)}
                            helperText={formik.touched.previousDegreeMarks && formik.errors.previousDegreeMarks}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="courseType">Course Type</label>
                        <TextField
                            id="courseType"
                            name="courseType"
                            fullWidth
                            select
                            value={formik.values.courseType}
                            onChange={formik.handleChange}
                            error={formik.touched.courseType && Boolean(formik.errors.courseType)}
                            helperText={formik.touched.courseType && formik.errors.courseType}
                        >
                            <MenuItem value="Management">Management</MenuItem>
                            <MenuItem value="Engineering">Engineering</MenuItem>
                            <MenuItem value="Arts">Arts</MenuItem>
                        </TextField>
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="university">University you are planning to go?</label>
                        <TextField
                            id="university"
                            name="university"
                            placeholder="Enter University"
                            fullWidth
                            value={formik.values.university}
                            onChange={formik.handleChange}
                            error={formik.touched.university && Boolean(formik.errors.university)}
                            helperText={formik.touched.university && formik.errors.university}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="courseSpecialization">Course Specialization</label>
                        <TextField
                            id="courseSpecialization"
                            name="courseSpecialization"
                            placeholder="Enter Specialization"
                            fullWidth
                            value={formik.values.courseSpecialization}
                            onChange={formik.handleChange}
                            error={formik.touched.courseSpecialization && Boolean(formik.errors.courseSpecialization)}
                            helperText={formik.touched.courseSpecialization && formik.errors.courseSpecialization}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="languageExam">Language Exam Taken</label>
                        <TextField
                            id="languageExam"
                            name="languageExam"
                            fullWidth
                            select
                            value={formik.values.languageExam}
                            onChange={formik.handleChange}
                            error={formik.touched.languageExam && Boolean(formik.errors.languageExam)}
                            helperText={formik.touched.languageExam && formik.errors.languageExam}
                        >
                            <MenuItem value="Not Taken">Not Taken</MenuItem>
                            <MenuItem value="IELTS">IELTS</MenuItem>
                            <MenuItem value="TOEFL">TOEFL</MenuItem>
                            <MenuItem value="PTE">PTE</MenuItem>
                        </TextField>
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="aptitudeExam">Aptitude Exam Taken</label>
                        <TextField
                            id="aptitudeExam"
                            name="aptitudeExam"
                            fullWidth
                            select
                            value={formik.values.aptitudeExam}
                            onChange={formik.handleChange}
                            error={formik.touched.aptitudeExam && Boolean(formik.errors.aptitudeExam)}
                            helperText={formik.touched.aptitudeExam && formik.errors.aptitudeExam}
                        >
                            <MenuItem value="Not Taken">Not Taken</MenuItem>
                            <MenuItem value="GRE">GRE</MenuItem>
                            <MenuItem value="GMAT">GMAT</MenuItem>
                        </TextField>
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="admissionStatus">Status of Admission</label>
                        <TextField
                            id="admissionStatus"
                            name="admissionStatus"
                            placeholder="Enter Status"
                            fullWidth
                            value={formik.values.admissionStatus}
                            onChange={formik.handleChange}
                            error={formik.touched.admissionStatus && Boolean(formik.errors.admissionStatus)}
                            helperText={formik.touched.admissionStatus && formik.errors.admissionStatus}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="courseDuration">Course Duration (in years)</label>
                        <TextField
                            id="courseDuration"
                            name="courseDuration"
                            placeholder="Enter Duration"
                            fullWidth
                            type="number"
                            value={formik.values.courseDuration}
                            onChange={formik.handleChange}
                            error={formik.touched.courseDuration && Boolean(formik.errors.courseDuration)}
                            helperText={formik.touched.courseDuration && formik.errors.courseDuration}
                        />
                    </div>
                </div>
                <div className='flex justify-end mt-6'>
                    <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary" onClick={handleNext}>
                        Submit
                    </button>
                </div>
            </div>
        </form>
    );
};

export default AcademicDetailsStep;
