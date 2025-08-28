import React, { useEffect } from 'react';
import { TextField, Button } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  country: Yup.string().required('Country is required'),
  university: Yup.string().required('University/College Name is required'),
  program: Yup.string().required('Program Name is required'),
  phone: Yup.string().required('Phone Number is required'),
});

const University = ({ onNext, setData, data }: { onNext: () => void, setData: any, data: any }) => {
  const formik = useFormik({
    initialValues: {
      fullName: data?.personalDetails?.fullName || '',
      email: data?.personalDetails?.email || '',
      country: data?.personalDetails?.country || '',
      university: data?.personalDetails?.university || '',
      program: data?.personalDetails?.program || '',
      phone: data?.personalDetails?.phone || '',
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      setData((prev: any) => ({
        ...prev,
        personalDetails: { ...values }
      }))
      onNext();
    },
  });

  const [isDialogOpen, setDialogOpen] = React.useState(false);
  const [isFormFilled, setIsFormFilled] = React.useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("token");
    if (isLoggedIn) {
      setIsFormFilled(true);
    }
  }, []);

  const handleButtonClick = () => {
    window.location.href = "/auth"
  };

  return (
    <div className="flex flex-col py-8 px-4 md:px-32 relative" >
      {!isFormFilled && (
        <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-full bg-white bg-opacity-80 flex flex-col items-center justify-center z-10">
          <p className="text-[#3A3A3A] text-xl text-center md:text-3xl">
            Please sign in to access the Sop Generator Tool
          </p>
          <button
            onClick={handleButtonClick}
            className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold hover:scale-105 transition-custom"
          >
            Sign In
          </button>
        </div>
      )}
      <div>
        <h1 className="text-3xl md:text-4xl text-[#020238] font-bold">Personal & Program Information</h1>
        <p className="text-[#a604c2] text-base md:text-lg flex justify-end py-4 font-semibold">
          Step 1 <span className="text-[#777676] px-1"> of 10</span>
        </p>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6 py-4">
          <div className='h-20'>
            <TextField
              fullWidth
              label="Your Full Name"
              variant="outlined"
              className='rounded-lg'
              {...formik.getFieldProps('fullName')}
              error={formik.touched.fullName && Boolean(formik.errors.fullName)}
              helperText={formik.touched.fullName && formik.errors.fullName as string}
            />
          </div>
          <div className='h-20'>
            <TextField
              fullWidth
              label="Your Email"
              variant="outlined"
              {...formik.getFieldProps('email')}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email as string}
            />
          </div>
          <div className='h-20'>
            <TextField
              fullWidth
              label="Your Phone Number"
              variant="outlined"
              {...formik.getFieldProps('phone')}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone as string}
            />
          </div>
          <div className='h-20'>
            <TextField
              fullWidth
              label="Target Country"
              variant="outlined"
              {...formik.getFieldProps('country')}
              error={formik.touched.country && Boolean(formik.errors.country)}
              helperText={formik.touched.country && formik.errors.country as string}
            />
          </div>
          <div className='h-20'>
            <TextField
              fullWidth
              label="Target University/College Name"
              variant="outlined"
              {...formik.getFieldProps('university')}
              error={formik.touched.university && Boolean(formik.errors.university)}
              helperText={formik.touched.university && formik.errors.university as string}
            />
          </div>
          <div className='h-20'>
            <TextField
              fullWidth
              label="Target Program Name"
              variant="outlined"
              {...formik.getFieldProps('program')}
              error={formik.touched.program && Boolean(formik.errors.program)}
              helperText={formik.touched.program && formik.errors.program as string}
            />
          </div>
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              color="primary"
              className="shin bg-custom-effect text-white p-2 w-full rounded-lg mt-4 font-bold hover:scale-105 transition-custom"
            >
              Next
            </button>
          </div>
        </form>
      </div>
      <style>{`
      #sop-generator .MuiInputBase-root.MuiOutlinedInput-root{
      border-radius: 16px;
      }`}</style>
    </div>
  );
};

export default University;
