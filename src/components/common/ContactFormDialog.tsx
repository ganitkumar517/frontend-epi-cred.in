'use client';
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
    Button,
    TextField,
    MenuItem,
    Select,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useContactFormMutation } from '@/store/api/homeApi';

// Mocked currencies data
const currencies = [
    { code: 'IN', countryCode: '+91' },
    { code: 'US', countryCode: '+1' },
    { code: 'GB', countryCode: '+44' },
    // Add more as needed
];

// Validation Schemas
const validationSchemaPersonal = Yup.object({
    name: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    phoneNumber: Yup.string().required('Required'),
    country: Yup.string().required('Required'),
    countryCode: Yup.string().required('Required'),
});

const ContactFormDialog = ({ children }: { children: React.ReactNode }) => {
    const [open, setOpen] = useState(false);
    const [contactForm, { isLoading }] = useContactFormMutation();

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const formikPersonal = useFormik({
        initialValues: {
            name: '',
            email: '',
            phoneNumber: '',
            country: '',
            countryCode: '+91', // Initialize countryCode
        },
        validationSchema: validationSchemaPersonal,
        onSubmit: (values, { resetForm }) => {
            contactForm({ name: values.name, number: values.countryCode + "-" + values.phoneNumber, email: values.email, targetCountry: values.country }).then((res => {
                setOpen(false);
                resetForm();
            })).catch((err => {
                console.log(err)
            }))

            // Add your form submission logic here, such as sending data to an API.
        },
    });

    // const renderMenuItem = (currency: any) => (
    //     <MenuItem key={currency.code} value={currency.countryCode}>
    //         <img
    //             src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
    //             alt={`${currency.countryCode} flag`}
    //             style={{ marginRight: "10px", width: "24px", height: "24px" }}
               
    //         />
    //         {currency.countryCode}
    //     </MenuItem>
    // );
    const renderMenuItem = (currency: any) => (
        <MenuItem key={currency.code} value={currency.countryCode}>
            <img
                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                alt={`${currency.countryCode} flag`}
                className="mr-0.5 sm:mr-4 xs:mr-1.5  w-6 h-6"
            />
            {currency.countryCode}
        </MenuItem>
    );

    return (
        <div>
            <div onClick={handleClickOpen}>{children}</div>
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Fill this form to apply</span>
                        <IconButton edge="end" color="inherit" onClick={handleClose} aria-label="close">
                            <CloseIcon />
                        </IconButton>
                    </div>
                </DialogTitle>
                <DialogContent dividers>
                    <form className='detailForm' onSubmit={formikPersonal.handleSubmit}>
                        <div className="flex flex-col space-y-4">
                            <div className='w-full h-20'>
                                <label htmlFor="name">Name</label>
                                <TextField
                                    id="name"
                                    name="name"
                                    placeholder="First Name"
                                    fullWidth
                                    value={formikPersonal.values.name}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.name && Boolean(formikPersonal.errors.name)}
                                    helperText={formikPersonal.touched.name && formikPersonal.errors.name}
                                />
                            </div>
                            <div className='w-full h-20'>
                                <label htmlFor="phoneNumber">Phone Number</label>
                                <div className="flex items-center">
                                    <Select
                                        labelId="country-code-label"
                                        id="countryCode"
                                        name="countryCode"
                                        value={formikPersonal.values.countryCode}
                                        onChange={formikPersonal.handleChange}
                                        className='sm:w-36 w-48 xs:w-40 '
                                        error={formikPersonal.touched.countryCode && Boolean(formikPersonal.errors.countryCode)}
                                    >
                                        {currencies.map(renderMenuItem)}
                                    </Select>
                                    <TextField
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        placeholder="Phone number"
                                        fullWidth
                                        value={formikPersonal.values.phoneNumber}
                                        onChange={formikPersonal.handleChange}
                                        error={formikPersonal.touched.phoneNumber && Boolean(formikPersonal.errors.phoneNumber)}
                                        helperText={formikPersonal.touched.phoneNumber && formikPersonal.errors.phoneNumber}
                                        style={{ marginLeft: "10px" }}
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
                                <label htmlFor="country">Target Country</label>
                                <TextField
                                    id="country"
                                    name="country"
                                    placeholder="Enter target country"
                                    fullWidth
                                    value={formikPersonal.values.country}
                                    onChange={formikPersonal.handleChange}
                                    error={formikPersonal.touched.country && Boolean(formikPersonal.errors.country)}
                                    helperText={formikPersonal.touched.country && formikPersonal.errors.country}
                                />
                            </div>
                        </div>
                        <DialogActions>
                            <button type="button" className='border-gradient py-2 w-32 rounded-lg' onClick={handleClose}>
                                <div className='text-gradient font-bold'>
                                    Cancel
                                </div>
                            </button>
                            <button type="submit" className='font-bold bg-custom-effect text-white py-2 w-32 rounded-lg'>
                                Submit
                            </button>
                        </DialogActions>
                    </form>
                </DialogContent>
            </Dialog>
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
    );
};

export default ContactFormDialog;
