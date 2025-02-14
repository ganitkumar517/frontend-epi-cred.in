"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { getAccessToken, getProfilePic } from "@/utils";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { Autocomplete, TextField, Checkbox, FormControl,  Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import { useGetAllTopicQuery, useCreateOverviewMutation, useEditOverviewMutation, useGetOverviewDataQuery, useGetOverviewDataByIdQuery } from "@/store/api/blogApi";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface JwtPayload {
  sub: string;
  name: string;
  email: string;
}

// Add validation schema
const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  contact: Yup.string().required('Contact is required'),
  overview: Yup.string()
    .required('Overview is required')
    .max(180, 'Overview must be 180 characters or less'),
  linkedIn: Yup.string()
    .url('Invalid LinkedIn URL')
    .required('LinkedIn URL is required'),
  photoUrl: Yup.mixed().required('Profile photo is required'),
});

export default function BlogDashboard() {
  const [profile, setProfile] = useState<JwtPayload | null>(null);
  const [open, setOpen] = useState(false);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedTopicsObjects, setSelectedTopicsObjects] = useState<any[]>([]);
  const router = useRouter();
  const currentDate = new Date();
  const { data: topics } = useGetAllTopicQuery(null);
  const formattedDate = currentDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

 
  
  const { data: overviewData, isLoading } = useGetOverviewDataQuery(null);
  const [createOverview] = useCreateOverviewMutation();
  const [editOverview] = useEditOverviewMutation();

  useEffect(() => {
    const storedProfile = getAccessToken();
    if (storedProfile) {
      try {
        const decoded: JwtPayload = jwtDecode(storedProfile);
        setProfile(decoded);
      } catch (error) {
        router.push("/");
        console.error("Error decoding JWT:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (overviewData) {
      formik.setValues({
        name: overviewData?.name || profile?.name || '',
        email: overviewData?.email || profile?.email || '',
        contact: overviewData?.contact || '',
        overview: overviewData?.overviewDescription || '',
        linkedIn: overviewData?.linkedInUrl || '',
        photoUrl: overviewData?.userProfilePic || '',
      });
      setSelectedTopics(overviewData?.expertise?.map((topic: any) => topic._id) || []);
      setSelectedTopicsObjects(overviewData?.expertise || []);
    }
  }, [overviewData, profile]);


  

  const formatName = (name: string | undefined) => {
    if (!name) return "";
    const [firstName] = name.split(" ");
    return firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      contact: '',
      overview: '',
      linkedIn: '',
      photoUrl: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      const formDataToSend = new FormData();
      
      if (overviewData) {
        formDataToSend.append('overviewId', overviewData._id);
      }

      if (values.photoUrl && typeof values.photoUrl === 'object' && 'name' in values.photoUrl) {
        formDataToSend.append('userProfilePic', values.photoUrl);
      } else if (typeof values.photoUrl === 'string' && !values.photoUrl.startsWith('http')) {
        const response = await fetch(values.photoUrl);
        const blob = await response.blob();
        const file = new File([blob], 'profile.jpg', { type: 'image/jpeg' });
        formDataToSend.append('userProfilePic', file);
      }

      formDataToSend.append('name', values.name);
      formDataToSend.append('overviewDescription', values.overview);
      selectedTopics.forEach((topic) => {
        formDataToSend.append("expertise", topic);
      });
      formDataToSend.append('linkedInUrl', values.linkedIn);
      formDataToSend.append('contact', values.contact);
      formDataToSend.append('email', values.email);

      try {
        if (overviewData) {
          await editOverview(formDataToSend).unwrap();
        } else {
          await createOverview(formDataToSend).unwrap();
        }
        setOpen(false);
      } catch (error) {
        console.error('Failed to save overview:', error);
      }
    },
  });

  
  

 

  return (
    <div>
      <div className="mt-12 pr-8 pb-12 hidden lg:block">
        <div
          className="h-64 flex px-14 justify-between rounded-[32px] pt-7 "
          style={{
            border: "1px solid #DA00FF",
            backgroundImage: "url('/image/HowItWorkBackground.svg')",
          }}
        >
          <div className="text-[#02347D] flex flex-col justify-evenly">
            <p>{formattedDate}</p>
            <div>
              <p className="font-semibold text-4xl">
                Welcome back, {formatName(profile?.name)} !
              </p>
              <p>Always stay updated in your student portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
              onClick={() => setOpen(true)}
            >
              {overviewData?  'Edit Overview' : 'Create Overview'}
            </Button>
          </div>
        </div>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{overviewData?  'Edit Overview' : 'Create Overview'}</DialogTitle>
        <DialogContent>
          <TextField 
            label="Name" 
            fullWidth 
            margin="dense"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />
          <TextField 
            label="Email" 
            fullWidth 
            margin="dense"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField 
            label="Contact" 
            fullWidth 
            margin="dense"
            name="contact"
            value={formik.values.contact}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.contact && Boolean(formik.errors.contact)}
            helperText={formik.touched.contact && formik.errors.contact}
          />
          <TextField
            label="Overview"
            fullWidth
            margin="dense"
            multiline
            rows={4}
            name="overview"
            inputProps={{ maxLength: 180 }}
            value={formik.values.overview}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.overview && Boolean(formik.errors.overview)}
            helperText={formik.touched.overview && formik.errors.overview}
          />
          <TextField 
            label="LinkedIn" 
            fullWidth 
            margin="dense"
            name="linkedIn"
            value={formik.values.linkedIn}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.linkedIn && Boolean(formik.errors.linkedIn)}
            helperText={formik.touched.linkedIn && formik.errors.linkedIn}
          />
          <div className="flex flex-col py-3">
            <input
              type="file"
              accept="image/*"
              id="imageUpload"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  // Create a preview URL for the selected file
                  const previewUrl = URL.createObjectURL(file);
                  formik.setFieldValue('photoUrl', file);
                }
              }}
            />
            <label htmlFor="imageUpload">
              <Button variant="contained" component="span">
                Upload Image
              </Button>
            </label>
            {formik.values.photoUrl && (
              <img
                src={typeof formik.values.photoUrl === 'string' 
                  ? formik.values.photoUrl 
                  : URL.createObjectURL(formik.values.photoUrl)}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-md mt-2"
              />
            )}
          </div>

          <FormControl fullWidth>
                      <Autocomplete
                        multiple
                        value={selectedTopicsObjects}
                        id="checkboxes-tags-demo"
                        options={topics?.data || []}
                        disableCloseOnSelect
                        getOptionLabel={(option: any) => option?.topic || ''}
                        isOptionEqualToValue={(option, value) => option._id === value._id}
                        onChange={(event: any, value: any) => {
                          setSelectedTopicsObjects(value);
                          setSelectedTopics(value.map((v: any) => v?._id));
                        }}
                        sx={{
                          borderRadius: "16px",
                        }}
                        renderOption={(props, option, { selected }) => (
                          <li {...props} key={option?._id || option?.topic}>
                            <Checkbox
                              icon={icon}
                              checkedIcon={checkedIcon}
                              style={{ marginRight: 8 }}
                              checked={selected}
                            />
                            {option?.topic}
                          </li>
                        )}
                        renderTags={(value, getTagProps) =>
                          value.map((option, index) => (
                            <Chip
                              label={option.topic}
                              {...getTagProps({ index })}
                              key={option._id}
                            />
                          ))
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Topics"
                            placeholder="Select topics"
                          />
                        )}
                      />
                    </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            color="primary" 
            onClick={() => formik.handleSubmit()}
          >
            {overviewData ? 'Update' : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
