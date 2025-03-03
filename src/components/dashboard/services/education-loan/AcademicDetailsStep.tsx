// components/steps/AcademicDetailsStep.tsx
'use client'
import React from 'react';
import { TextField, MenuItem } from '@mui/material';

interface AcademicDetailsProps {
    formik: any;
    handleNext: () => void;
}

const AcademicDetailsStep: React.FC<AcademicDetailsProps> = ({ formik, handleNext }) => {

    return (
        <form className='detailForm ' onSubmit={formik.handleSubmit}>
            <div className="flex flex-col space-y-4">
                {/* Use responsive grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className='w-full h-20'>
                        <label htmlFor="previousDegreeName">Previous Degree Name</label>
                        <TextField
                            id="previousDegreeName"
                            name="previousDegreeName"
                            placeholder="Enter Previous Degree Name"
                            type='text'
                            fullWidth
                            value={formik.values.previousDegreeName}
                            onChange={formik.handleChange}
                            error={formik.touched.previousDegreeName && Boolean(formik.errors.previousDegreeName)}
                            helperText={formik.touched.previousDegreeName && formik.errors.previousDegreeName}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="previousDegreeMarks">Previous Degree Marks (%)</label>
                        <TextField
                            id="previousDegreeMarks"
                            name="previousDegreeMarks"
                            placeholder="Enter Marks"
                            type='number'
                            fullWidth
                            value={formik.values.previousDegreeMarks}
                            onChange={formik.handleChange}
                            error={formik.touched.previousDegreeMarks && Boolean(formik.errors.previousDegreeMarks)}
                            helperText={formik.touched.previousDegreeMarks && formik.errors.previousDegreeMarks}
                        />
                    </div>
                    <div className='w-full h-20'>
                        <label htmlFor="courseType" >Course Type</label>
                        <TextField
                            id="courseType"
                            name="courseType"
                            fullWidth
                            select
                            value={formik.values.courseType || 'default'}
                            onChange={formik.handleChange}
                            error={formik.touched.courseType && Boolean(formik.errors.courseType)}
                            helperText={formik.touched.courseType && formik.errors.courseType}
                            inputProps={{
                                'aria-label': 'courseType',
                            }}
                        >
                            <MenuItem value='default' disabled >
                                <div className='text-[#757575] opacity-30'>
                                    Select Course Type
                                </div>
                            </MenuItem>
                            <MenuItem value="STEM">STEM</MenuItem>
                            <MenuItem value="NON-STEM">NON-STEM</MenuItem>
                            <MenuItem value="Management">Management</MenuItem>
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
                            name="courseName"
                            placeholder="Enter Specialization"
                            fullWidth
                            value={formik.values.courseName}
                            onChange={formik.handleChange}
                            error={formik.touched.courseName && Boolean(formik.errors.courseName)}
                            helperText={formik.touched.courseName && formik.errors.courseName}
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
                            inputProps={{
                                'aria-label': 'language-exam-token',
                            }}
                        >
                            <MenuItem value="Not Taken">Not Taken</MenuItem>
                            <MenuItem value="IELTS">IELTS</MenuItem>
                            <MenuItem value="TOEFL">TOEFL</MenuItem>
                            <MenuItem value="PTE">PTE</MenuItem>
                            <MenuItem value="DET">DET</MenuItem>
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
                            inputProps={{
                                'aria-label': 'Aptitude-Exam-Taken',
                            }}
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
                            select
                            value={formik.values.admissionStatus || 'default'}
                            onChange={formik.handleChange}
                            error={formik.touched.admissionStatus && Boolean(formik.errors.admissionStatus)}
                            helperText={formik.touched.admissionStatus && formik.errors.admissionStatus}
                            inputProps={{
                                'aria-label': 'Status-of-Admission',
                            }}
                        >
                            <MenuItem value='default' disabled >
                                <div className='text-[#757575] opacity-30'>
                                    Select Status
                                </div>
                            </MenuItem>
                            <MenuItem value="Waiting for Admission Letter">Waiting for Admission Letter</MenuItem>
                            <MenuItem value="Admission Letter Received">Admission Letter Received</MenuItem>
                        </TextField>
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
                <div className='flex justify-end mt-6 py-10'>
                    <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary" onClick={handleNext}>
                        Next
                    </button>
                </div>
            </div>
        </form>
    );
};

export default AcademicDetailsStep;
