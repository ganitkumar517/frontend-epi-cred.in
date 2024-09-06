'use client'
import React, { useState, useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Box, Tab, Tabs, TextField, Grid, FormControl, Select, MenuItem } from '@mui/material';
import EditIcon from '../../../../public/dashboard/lucide_edit.svg'
import Image from 'next/image';
import dayjs from 'dayjs';
import { useCreateAcademicDetailMutation, useCreatePersonalDetailMutation } from '@/store/api/dashboardApi';
import toast from 'react-hot-toast';


const validationSchemaPersonal = Yup.object({
    name: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email format'),
    pincode: Yup.string().required('Required'),
    phoneNumber: Yup.string().required('Required'),
    dateOfBirth: Yup.date().required('Required'),
    gender: Yup.string().required('Required'),
    educationLevel: Yup.string().required('Required'),
    country: Yup.string().required('Required'),
});

const validationSchemaAcademic = Yup.object({
    admissionStatus: Yup.string().required('Required'),
    previousDegreeMarks: Yup.number().required('Required').min(0).max(100),
    previousDegreeName: Yup.string().required('Required'),
    courseType: Yup.string().required('Required'),
    university: Yup.string().required('Required'),
    courseDuration: Yup.number().required('Required').min(1),
    courseName: Yup.string().required('Required'),
    aptitudeExam: Yup.string().required('Required'),
    languageExam: Yup.string().required('Required'),
});

interface Currency {
    code: string;
    countryCode: string;
}

const currencies: Currency[] = [
    { code: 'IN', countryCode: '+91' },
    // Add more currencies as needed
];

interface PersonalFormValues {
    name: string;
    email: string;
    pincode: string;
    phoneNumber: string;
    dateOfBirth: string;
    gender: string;
    educationLevel: string;
    country: string;
}

interface AcademicFormValues {
    admissionStatus: string;
    previousDegreeMarks: string;
    previousDegreeName: string;
    courseType: string;
    university: string;
    courseDuration: string;
    courseName: string;
    aptitudeExam: string;
    languageExam: string;
}
interface ProfileDetail {
    name: string,
    email: string,
    phoneNumber: string,
    updatedAt: string,
}
interface ProfileFormProps {
    personalInitialData?: PersonalFormValues;
    academicInitialData?: AcademicFormValues;
    profileData?: ProfileDetail;
}

const DetailForm = ({ personalInitialData, academicInitialData, profileData }: ProfileFormProps) => {
    const [tabValue, setTabValue] = useState(0);
    const [countryCode, setCountryCode] = React.useState<string>('IN');
    const [editMode, setEditMode] = useState(false);
    const [editPersonalDetails, { isLoading: profileDetailsLoading }] = useCreatePersonalDetailMutation();
    const [editAcademicDetails, { isLoading: academicDetailsLoading }] = useCreateAcademicDetailMutation();
    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    const personalInitialValues = useMemo(() => {
        console.log(profileData, "this is data")
        const defaultPersonalValues = {
            name: profileData?.name || '',
            email: profileData?.email || '',
            pincode: '',
            phoneNumber: profileData?.phoneNumber || '',
            dateOfBirth: '',
            gender: 'male',
            educationLevel: 'Graduate',
            country: 'India',
        };
        if (personalInitialData && typeof personalInitialData === 'object') {
            return {
                ...personalInitialData,  // Merge the personalInitialData fields
                name: profileData?.name || '',
                email: profileData?.email || '',
                phoneNumber: profileData?.phoneNumber || '',
            };
        }

        return defaultPersonalValues;
    }, [personalInitialData, profileData]);

    // Memoize initial values for academic form
    const academicInitialValues = useMemo(() => {
        const defaultAcademicValues = {
            admissionStatus: 'Waiting for Admission Letter',
            previousDegreeMarks: '',
            previousDegreeName: '',
            courseType: '',
            university: '',
            courseDuration: '',
            courseName: '',
            aptitudeExam: 'Not Taken',
            languageExam: 'Not Taken',
        };
        return academicInitialData ? academicInitialData : defaultAcademicValues;
    }, [academicInitialData]);


    const formikPersonal = useFormik({
        initialValues: personalInitialValues,
        validationSchema: validationSchemaPersonal,
        enableReinitialize: true,
        onSubmit: (values) => {
            console.log(values);
            editPersonalDetails(values)
                .then((res) => {
                    console.log(res)
                    toast.success('Personal Details Updated successfully')
                    setEditMode(!editMode)
                })
                .catch((err) => {
                    toast.error('Personal Details Update failed')
                })
        },
    });

    const formikAcademic = useFormik({
        initialValues: academicInitialValues,
        validationSchema: validationSchemaAcademic,
        enableReinitialize: true,
        onSubmit: (values) => {
            console.log(values);
            editAcademicDetails(values)
                .then((res) => {
                    console.log(res)
                    toast.success('Academic Details Updated successfully')
                    setEditMode(!editMode)
                })
                .catch((err) => {
                    toast.error('Academic Details Update failed')
                })
        },
    });

    const renderMenuItem = (currency: Currency) => (
        <MenuItem key={currency.code} value={currency.code} className='flex'>
            <img
                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                alt={`${currency.countryCode} flag`}
                style={{ marginRight: "10px", width: "24px", height: "24px" }}
            />
            {currency.countryCode}
        </MenuItem>

    );
    return (
        <div className='my-8 mb-12'>
            <div>
                <Tabs value={tabValue} onChange={handleTabChange} centered>
                    <Tab label="Personal Details" />
                    <Tab label="Academic Details" />
                </Tabs>
                <div className='flex w-full justify-between items-center py-4'>
                    <div className='cursor-pointer' onClick={() => setEditMode(!editMode)}>
                        <Image src={EditIcon} alt='editIcon' />
                    </div>
                    <div>
                        <span className='text-[#E6E6E6] font-sarabun'>last updated: <span className='text-[#969696]'>{dayjs(profileData?.updatedAt).format('DD/MM/YY')}</span></span>
                    </div>
                </div>
                {tabValue === 0 && (
                    <Box component="form" className='detailForm' onSubmit={formikPersonal.handleSubmit} sx={{ mt: 3 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="name">Full Name</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="name"
                                    name="name"
                                    value={formikPersonal.values.name}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.name && Boolean(formikPersonal.errors.name)}
                                    helperText={formikPersonal.touched.name && formikPersonal.errors.name}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="email">Email</label>
                                <TextField
                                    disabled={true}
                                    fullWidth
                                    id="email"
                                    name="email"
                                    value={formikPersonal.values.email}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.email && Boolean(formikPersonal.errors.email)}
                                    helperText={formikPersonal.touched.email && formikPersonal.errors.email}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="pincode">Pincode</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="pincode"
                                    name="pincode"
                                    value={formikPersonal.values.pincode}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.pincode && Boolean(formikPersonal.errors.pincode)}
                                    helperText={formikPersonal.touched.pincode && formikPersonal.errors.pincode}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <Grid item xs={10} className='text-start w-full'>
                                    <label className='-mb-4'>Mobile number</label>
                                </Grid>
                                <div className='flex gap-2 w-full'>
                                    <Grid item xs={4} className="!pt-0 w-40">
                                        <FormControl fullWidth>
                                            <Select
                                                disabled={!editMode}
                                                labelId="country-code-label"
                                                id="outlined-select-currency"
                                                value={countryCode}
                                                onChange={(event) => setCountryCode(event.target.value as string)}
                                            >
                                                {currencies.map(renderMenuItem)}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} className="!pt-0 w-full">
                                        <TextField
                                            disabled={!editMode}
                                            fullWidth
                                            id="phoneNumber"
                                            name="phoneNumber"
                                            value={formikPersonal.values.phoneNumber}
                                            onChange={formikPersonal.handleChange}
                                            error={formikPersonal.touched.phoneNumber && Boolean(formikPersonal.errors.phoneNumber)}
                                            helperText={formikPersonal.touched.phoneNumber && formikPersonal.errors.phoneNumber}
                                        />
                                    </Grid>
                                </div>
                            </div>

                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="dateOfBirth">Date of Birth</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="dateOfBirth"
                                    name="dateOfBirth"
                                    type="date"
                                    value={formikPersonal.values.dateOfBirth ? dayjs(formikPersonal.values.dateOfBirth).format('YYYY-MM-DD') : ''}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.dateOfBirth && Boolean(formikPersonal.errors.dateOfBirth)}
                                    helperText={formikPersonal.touched.dateOfBirth && formikPersonal.errors.dateOfBirth}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="gender">Gender</label>
                                <Select
                                    disabled={!editMode}
                                    fullWidth
                                    id="gender"
                                    name="gender"
                                    value={formikPersonal.values.gender}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.gender && Boolean(formikPersonal.errors.gender)}
                                // helperText={formikPersonal.touched.gender && formikPersonal.errors.gender}
                                >
                                    <MenuItem value={"male"}>Male</MenuItem>
                                    <MenuItem value={"female"}>Female</MenuItem>
                                    <MenuItem value={"other"}>Other</MenuItem>
                                </Select>
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="educationLevel">Education Level</label>
                                <Select
                                    disabled={!editMode}
                                    fullWidth
                                    id="educationLevel"
                                    name="educationLevel"
                                    value={formikPersonal.values.educationLevel}
                                    onChange={formikPersonal.handleChange}
                                    // helperText={formikPersonal.touched.educationLevel && formikPersonal.errors.educationLevel}
                                    error={formikPersonal.touched.educationLevel && Boolean(formikPersonal.errors.educationLevel)}
                                >
                                    <MenuItem value={"Graduate"}>Graduate</MenuItem>
                                    <MenuItem value={"Post Graduate/Masters"}>Post Graduate/Masters</MenuItem>
                                    <MenuItem value={"PHD"}>PHD</MenuItem>
                                </Select>
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="country">Country</label>
                                <Select
                                    disabled={!editMode}
                                    fullWidth
                                    id="country"
                                    name="country"
                                    value={formikPersonal.values.country}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.country && Boolean(formikPersonal.errors.country)}
                                // helperText={formikPersonal.touched.country && formikPersonal.errors.country}
                                >
                                    <MenuItem value={"India"}>India</MenuItem>
                                    <MenuItem value={"USA"}>USA</MenuItem>
                                    <MenuItem value={"UK"}>UK</MenuItem>
                                </Select>
                            </div>
                        </div>
                        {editMode && (
                            <Box mt={4}>
                                <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg'>Submit</button>
                            </Box>)}
                    </Box>
                )}
                {tabValue === 1 && (
                    <Box component="form" className='detailForm' onSubmit={formikAcademic.handleSubmit} sx={{ mt: 3 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>


                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="previousDegreeMarks">Previous Degree Marks (%)</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="previousDegreeMarks"
                                    name="previousDegreeMarks"
                                    value={formikAcademic.values.previousDegreeMarks}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.previousDegreeMarks && Boolean(formikAcademic.errors.previousDegreeMarks)}
                                    helperText={formikAcademic.touched.previousDegreeMarks && formikAcademic.errors.previousDegreeMarks}
                                />
                            </div>

                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="previousDegreeMarks">Previous Degree Name</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="previousDegreeName"
                                    name="previousDegreeName"
                                    value={formikAcademic.values.previousDegreeName}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.previousDegreeName && Boolean(formikAcademic.errors.previousDegreeName)}
                                    helperText={formikAcademic.touched.previousDegreeName && formikAcademic.errors.previousDegreeName}
                                />
                            </div>

                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="admissionStatus">Admission Status</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    select
                                    id="admissionStatus"
                                    name="admissionStatus"
                                    value={formikAcademic.values.admissionStatus || "Waiting for Admission Letter"}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.admissionStatus && Boolean(formikAcademic.errors.admissionStatus)}
                                    helperText={formikAcademic.touched.admissionStatus && formikAcademic.errors.admissionStatus}
                                >
                                    <MenuItem value="Waiting for Admission Letter">Waiting for Admission Letter</MenuItem>
                                    <MenuItem value="Offer letter received">Offer letter received</MenuItem>
                                </TextField>
                            </div>

                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="courseType">Course Type</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="courseType"
                                    name="courseType"
                                    value={formikAcademic.values.courseType}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.courseType && Boolean(formikAcademic.errors.courseType)}
                                    helperText={formikAcademic.touched.courseType && formikAcademic.errors.courseType}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="university">University you are planning to?</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="university"
                                    name="university"
                                    value={formikAcademic.values.university}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.university && Boolean(formikAcademic.errors.university)}
                                    helperText={formikAcademic.touched.university && formikAcademic.errors.university}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="courseDuration">Course Duration (in years)</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="courseDuration"
                                    name="courseDuration"
                                    value={formikAcademic.values.courseDuration}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.courseDuration && Boolean(formikAcademic.errors.courseDuration)}
                                    helperText={formikAcademic.touched.courseDuration && formikAcademic.errors.courseDuration}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="courseName">Course Name</label>
                                <TextField
                                    disabled={!editMode}
                                    fullWidth
                                    id="courseName"
                                    name="courseName"
                                    value={formikAcademic.values.courseName}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.courseName && Boolean(formikAcademic.errors.courseName)}
                                    helperText={formikAcademic.touched.courseName && formikAcademic.errors.courseName}
                                />
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="aptitudeExam">Aptitude Exam Taken</label>
                                <Select
                                    disabled={!editMode}
                                    fullWidth
                                    id="aptitudeExam"
                                    name="aptitudeExam"
                                    value={formikAcademic.values.aptitudeExam}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.aptitudeExam && Boolean(formikAcademic.errors.aptitudeExam)}
                                // helperText={formikAcademic.touched.aptitudeExam && formikAcademic.errors.aptitudeExam}
                                >
                                    <MenuItem value={"Not Taken"}>Not Taken</MenuItem>
                                    <MenuItem value={"GRE"}>GRE</MenuItem>
                                    <MenuItem value={"GMAT"}>GMAT</MenuItem>
                                    <MenuItem value={"Both"}>Both</MenuItem>
                                </Select>
                            </div>
                            <div style={{ flex: '0 0 calc(50% - 8px)' }}>
                                <label htmlFor="languageExam">Language Exam Taken</label>
                                <Select
                                    disabled={!editMode}
                                    fullWidth
                                    id="languageExam"
                                    name="languageExam"
                                    value={formikAcademic.values.languageExam}
                                    onChange={formikAcademic.handleChange}
                                    error={formikAcademic.touched.languageExam && Boolean(formikAcademic.errors.languageExam)}
                                // helperText={formikAcademic.touched.languageExam && formikAcademic.errors.languageExam}
                                >
                                    <MenuItem value={"Not Taken"}>Not Taken</MenuItem>
                                    <MenuItem value={"IELTS"}>IELTS</MenuItem>
                                    <MenuItem value={"PTE"}>PTE</MenuItem>
                                    <MenuItem value={"Both"}>Both</MenuItem>
                                </Select>
                            </div>
                        </div>
                        {editMode && (
                            <Box mt={4}>
                                <button type="submit" className='bg-custom-effect text-white py-3 w-32 rounded-lg'>Submit</button>
                            </Box>)}
                    </Box>
                )}
            </div>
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

                .detailForm .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline {
                border: none;
                box-shadow: 2px 2px 2px 0px #DA00FF1A, -1px -1px 2px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
               }

                .detailForm .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
                border: ${editMode ? "1px solid #DA00FF" : "none"};
                box-shadow: 2px 2px 4px 0px #DA00FF1A, -1px -1px 4px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
                }

                .detailForm .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
                border: ${editMode ? "1px solid #DA00FF" : "none"};
                box-shadow: 2px 2px 4px 0px #DA00FF1A, -1px -1px 4px 0px #DA00FF33;
                border-radius: 8px;
                font-family: Sarabun, sans-serif !important;
               }

            `}</style>
        </div>
    );
};

export default DetailForm;