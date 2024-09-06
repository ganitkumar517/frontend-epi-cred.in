'use client'
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button, TextField, MenuItem } from '@mui/material';

// Validation Schemas
const validationSchemaPersonal = Yup.object({
    firstName: Yup.string().required('Required'),
    surname: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    gender: Yup.string().required('Required'),
    phoneNumber: Yup.string().required('Required'),
});

const validationSchemaAcademic = Yup.object({
    targetCountry: Yup.string().required('Required'),
    targetIntake: Yup.string().required('Required'),
    university: Yup.string().required('Required'),
    targetCourse: Yup.string().required('Required'),
    admissionStatus: Yup.string().required('Required'),
});

const validationSchemaAccommodation = Yup.object({
    city: Yup.string().required('Required'),
    bookingPreferences: Yup.string().required('Required'),
    moveInDate: Yup.date().required('Required'),
    note: Yup.string(),
});

const AccommodationForm = ({ setStepCount }: { setStepCount: any }) => {
    const [step, setStep] = useState(0);

    const formikPersonal = useFormik({
        initialValues: {
            firstName: '',
            surname: '',
            email: '',
            phoneNumber: '',
            gender: 'Male',
        },
        validationSchema: validationSchemaPersonal,
        onSubmit: () => setStep(1),
    });

    const formikAcademic = useFormik({
        initialValues: {
            targetCountry: 'India',
            targetIntake: 'Spring 2024(Jan-Feb)',
            university: '',
            targetCourse: '',
            admissionStatus: 'Waiting for the offer letter',
        },
        validationSchema: validationSchemaAcademic,
        onSubmit: () => setStep(2),
    });

    const formikAccommodation = useFormik({
        initialValues: {
            city: 'Mumbai',
            bookingPreferences: 'Private',
            moveInDate: '',
            note: '',
        },
        validationSchema: validationSchemaAccommodation,
        onSubmit: (values) => {
            console.log('Form Values:', values);
            // Handle final form submission here
        },
    });

    const handleBack = () => {
        if (step === 0) return;
        setStep(step - 1);
    };

    useEffect(() => {
        setStepCount(step + 1)
    }, [step])

    return (
        <div className="mt-10">
            <div className='py-6 text-xl text-[#3A3A3A]'>
                {step === 1 ? <>Academic Details</> : step === 2 ? <>Accommodation Details</> : <>Personal Details</>}
            </div>
            <div>
                {step === 0 && (
                    <form className='detailForm' onSubmit={formikPersonal.handleSubmit}>
                        <div className="flex flex-col space-y-4">
                            <div className="grid grid-cols-2 gap-4 gap-y-6">
                                <div className='flex items-center gap-2 w-full'>
                                    <div className='w-full h-20'>
                                        <label htmlFor="firstName">First Name</label>
                                        <TextField
                                            id="firstName"
                                            name="firstName"
                                            placeholder="First Name"
                                            fullWidth
                                            value={formikPersonal.values.firstName}
                                            onChange={formikPersonal.handleChange}
                                            error={formikPersonal.touched.firstName && Boolean(formikPersonal.errors.firstName)}
                                            helperText={formikPersonal.touched.firstName && formikPersonal.errors.firstName}
                                        />
                                    </div>
                                    <div className='w-full h-20'>
                                        <label htmlFor="surname">Surname</label>
                                        <TextField
                                            id="surname"
                                            name="surname"
                                            placeholder="Surname"
                                            fullWidth
                                            value={formikPersonal.values.surname}
                                            onChange={formikPersonal.handleChange}
                                            error={formikPersonal.touched.surname && Boolean(formikPersonal.errors.surname)}
                                            helperText={formikPersonal.touched.surname && formikPersonal.errors.surname}
                                        />
                                    </div>
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="email">Email</label>
                                    <TextField
                                        id="email"
                                        name="email"
                                        placeholder="xyz@gmail.com"
                                        type="email"
                                        fullWidth
                                        value={formikPersonal.values.email}
                                        onChange={formikPersonal.handleChange}
                                        error={formikPersonal.touched.email && Boolean(formikPersonal.errors.email)}
                                        helperText={formikPersonal.touched.email && formikPersonal.errors.email}
                                    />
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="phoneNumber">Phone Number</label>
                                    <TextField
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        placeholder="Phone number"
                                        fullWidth
                                        value={formikPersonal.values.phoneNumber}
                                        onChange={formikPersonal.handleChange}
                                        error={formikPersonal.touched.phoneNumber && Boolean(formikPersonal.errors.phoneNumber)}
                                        helperText={formikPersonal.touched.phoneNumber && formikPersonal.errors.phoneNumber}
                                    />
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="gender">Gender</label>
                                    <TextField
                                        id="gender"
                                        name="gender"
                                        placeholder="Select Gender"
                                        select
                                        fullWidth
                                        value={formikPersonal.values.gender}
                                        onChange={formikPersonal.handleChange}
                                        error={formikPersonal.touched.gender && Boolean(formikPersonal.errors.gender)}
                                        helperText={formikPersonal.touched.gender && formikPersonal.errors.gender}
                                    >
                                        <MenuItem value="Male">Male</MenuItem>
                                        <MenuItem value="Female">Female</MenuItem>
                                        <MenuItem value="Other">Other</MenuItem>
                                    </TextField>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-4 mt-6">
                            <button type="submit" className='font-bold bg-custom-effect text-white py-3 w-32 rounded-lg'>
                                Next
                            </button>
                        </div>
                    </form>
                )}
                {step === 1 && (
                    <form className='detailForm' onSubmit={formikAcademic.handleSubmit}>
                        <div className="flex flex-col space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className='w-full h-20'>
                                    <label htmlFor="targetCountry">Target Country</label>
                                    <TextField
                                        id="targetCountry"
                                        name="targetCountry"
                                        placeholder="Select Country"
                                        fullWidth
                                        select
                                        value={formikAcademic.values.targetCountry}
                                        onChange={formikAcademic.handleChange}
                                        error={formikAcademic.touched.targetCountry && Boolean(formikAcademic.errors.targetCountry)}
                                        helperText={formikAcademic.touched.targetCountry && formikAcademic.errors.targetCountry}
                                    >
                                        <MenuItem value="India">India</MenuItem>
                                        <MenuItem value="USA">USA</MenuItem>
                                        <MenuItem value="UK">UK</MenuItem>
                                    </TextField>
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="targetIntake">Target Intake</label>
                                    <TextField
                                        id="targetIntake"
                                        name="targetIntake"
                                        placeholder="Select Intake"
                                        fullWidth
                                        select
                                        value={formikAcademic.values.targetIntake}
                                        onChange={formikAcademic.handleChange}
                                        error={formikAcademic.touched.targetIntake && Boolean(formikAcademic.errors.targetIntake)}
                                        helperText={formikAcademic.touched.targetIntake && formikAcademic.errors.targetIntake}
                                    >
                                        <MenuItem value="Spring 2024(Jan-Feb)">Spring 2024(Jan-Feb)</MenuItem>
                                        <MenuItem value="Spring 2024(Mar-April)">Spring 2024(Mar-April)</MenuItem>
                                        <MenuItem value="Spring 2024(May-Jun)">Spring 2024(May-Jun)</MenuItem>
                                    </TextField>
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="university">University</label>
                                    <TextField
                                        id="university"
                                        name="university"
                                        placeholder="Enter University"
                                        fullWidth
                                        value={formikAcademic.values.university}
                                        onChange={formikAcademic.handleChange}
                                        error={formikAcademic.touched.university && Boolean(formikAcademic.errors.university)}
                                        helperText={formikAcademic.touched.university && formikAcademic.errors.university}
                                    />
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="targetCourse">Target Course</label>
                                    <TextField
                                        id="targetCourse"
                                        name="targetCourse"
                                        placeholder="Enter Course Name"
                                        fullWidth
                                        value={formikAcademic.values.targetCourse}
                                        onChange={formikAcademic.handleChange}
                                        error={formikAcademic.touched.targetCourse && Boolean(formikAcademic.errors.targetCourse)}
                                        helperText={formikAcademic.touched.targetCourse && formikAcademic.errors.targetCourse}
                                    />
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="admissionStatus">Status of Admission</label>
                                    <TextField
                                        id="admissionStatus"
                                        name="admissionStatus"
                                        fullWidth
                                        select
                                        value={formikAcademic.values.admissionStatus || "Waiting for the offer letter"}
                                        onChange={formikAcademic.handleChange}
                                        error={formikAcademic.touched.admissionStatus && Boolean(formikAcademic.errors.admissionStatus)}
                                        helperText={formikAcademic.touched.admissionStatus && formikAcademic.errors.admissionStatus}
                                    >
                                        <MenuItem value="Waiting for the offer letter">Waiting for the offer letter</MenuItem>
                                        <MenuItem value="offer letter Approve">offer letter Approve</MenuItem>
                                    </TextField>
                                </div>
                            </div>
                            <div className="flex justify-end space-x-4 mt-6">
                                <button type="submit" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                                    <div className='text-gradient font-bold'>
                                        Back
                                    </div>
                                </button>
                                <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary">
                                    Next
                                </button>
                            </div>
                        </div>
                    </form>
                )}
                {step === 2 && (
                    <form className='detailForm' onSubmit={formikAccommodation.handleSubmit}>
                        <div className="flex flex-col space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className='w-full h-20'>
                                    <label htmlFor="city">City</label>
                                    <TextField
                                        id="city"
                                        name="city"
                                        fullWidth
                                        select
                                        value={formikAccommodation.values.city}
                                        onChange={formikAccommodation.handleChange}
                                        error={formikAccommodation.touched.city && Boolean(formikAccommodation.errors.city)}
                                        helperText={formikAccommodation.touched.city && formikAccommodation.errors.city}
                                    >
                                        <MenuItem value="Mumbai">Mumbai</MenuItem>
                                        <MenuItem value="Delhi">Delhi</MenuItem>
                                        <MenuItem value="Pune">Pune</MenuItem>
                                    </TextField>
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="bookingPreferences">Booking Preferences</label>
                                    <TextField
                                        id="bookingPreferences"
                                        name="bookingPreferences"
                                        fullWidth
                                        select
                                        value={formikAccommodation.values.bookingPreferences}
                                        onChange={formikAccommodation.handleChange}
                                        error={formikAccommodation.touched.bookingPreferences && Boolean(formikAccommodation.errors.bookingPreferences)}
                                        helperText={formikAccommodation.touched.bookingPreferences && formikAccommodation.errors.bookingPreferences}
                                    >
                                        <MenuItem value="On-Campus">On-Campus</MenuItem>
                                        <MenuItem value="Private">Private</MenuItem>
                                        <MenuItem value="Shared">Shared</MenuItem>
                                        <MenuItem value="Others">Others</MenuItem>
                                    </TextField>
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="moveInDate">Expected Move-in Date</label>
                                    <TextField
                                        id="moveInDate"
                                        name="moveInDate"
                                        type="date"
                                        fullWidth
                                        value={formikAccommodation.values.moveInDate}
                                        onChange={formikAccommodation.handleChange}
                                        error={formikAccommodation.touched.moveInDate && Boolean(formikAccommodation.errors.moveInDate)}
                                        helperText={formikAccommodation.touched.moveInDate && formikAccommodation.errors.moveInDate}
                                    />
                                </div>
                                <div className='w-full h-20'>
                                    <label htmlFor="note">Additional Notes</label>
                                    <TextField
                                        id="note"
                                        name="note"
                                        fullWidth
                                        placeholder='Write your note here'
                                        value={formikAccommodation.values.note}
                                        onChange={formikAccommodation.handleChange}
                                        error={formikAccommodation.touched.note && Boolean(formikAccommodation.errors.note)}
                                        helperText={formikAccommodation.touched.note && formikAccommodation.errors.note}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-4 mt-6">
                                <button type="submit" className='border-gradient py-3 w-32 rounded-lg' onClick={handleBack}>
                                    <div className='text-gradient font-bold'>
                                        Back
                                    </div>
                                </button>
                                <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg font-bold' color="primary">
                                    Next
                                </button>
                            </div>
                        </div>
                    </form>
                )}
                <style>{`
             .MuiButtonBase-root.MuiMenuItem-root {
                    font-family: Sarabun, sans-serif !important;
                }
                .detailForm label {
                    color: #969696;
                    font-weight: 600;
              }

                .detailForm .MuiOutlinedInput-root .MuiInputBase-input {
                    color: #4479CE !important;
                    height: 15px !important;
                    min-height: 0px;
                    display: flex;
                    align-items: center;
              }
                .detailForm .MuiInputBase-input::placeholder {
                    color: #969696 !important;
              }

                .detailForm .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline {
                border: none;
                box-shadow: 2px 2px 2px 0px #DA00FF1A, -1px -1px 2px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
               }

                .detailForm .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
                border: "1px solid #DA00FF";
                box-shadow: 2px 2px 4px 0px #DA00FF1A, -1px -1px 4px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
                }

                .detailForm .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
                border: "1px solid #DA00FF";
                box-shadow: 2px 2px 4px 0px #DA00FF1A, -1px -1px 4px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
               }

            `}</style>
            </div>
        </div>
    );
};

export default AccommodationForm;
