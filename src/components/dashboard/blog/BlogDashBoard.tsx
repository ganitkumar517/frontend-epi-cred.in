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



interface JwtPayload {
  sub: string;
  name: string;
  email: string;
}

export default function BlogDashboard() {
  const [profile, setProfile] = useState<JwtPayload | null>(null);
  const [open, setOpen] = useState(false);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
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

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    overview: "",
    linkedIn: "",
    photoUrl: "" as string | File,
  });
  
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

  // useEffect(() => {
  //   if (overviewData?.data) {
  //     setFormData({
  //       name: overviewData.data.name || profile?.name || "",
  //       email: overviewData.data.email || profile?.email || "",
  //       contact: overviewData.data.contact || "",
  //       overview: overviewData.data.overview || "",
  //       linkedIn: overviewData.data.linkedIn || "",
  //       photoUrl: overviewData.data.photoUrl || "",
  //     });
  //     setSelectedTopics(overviewData.data.topics || []);
  //   }
  // }, [overviewData, profile]);

  

  const formatName = (name: string | undefined) => {
    if (!name) return "";
    const [firstName] = name.split(" ");
    return firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  };

  const handleSubmit = async () => {
    // Validate if all required fields are present
    if (!formData.photoUrl || !formData.name || !formData.overview || 
        selectedTopics.length === 0 || !formData.linkedIn || 
        !formData.contact || !formData.email) {
      alert("All fields are required");
      return;
    }

    const formDataToSend = new FormData();
    
    // Add overviewId when editing
    if (overviewData?.data) {
      formDataToSend.append('overviewId', overviewData.data._id);
    }

    if (formData.photoUrl instanceof File) {
      formDataToSend.append('userProfilePic', formData.photoUrl);
    } else if (typeof formData.photoUrl === 'string' && !formData.photoUrl.startsWith('http')) {
      const response = await fetch(formData.photoUrl);
      const blob = await response.blob();
      const file = new File([blob], 'profile.jpg', { type: 'image/jpeg' });
      formDataToSend.append('userProfilePic', file);
    }

    formDataToSend.append('name', formData.name);
    formDataToSend.append('overviewDescription', formData.overview);
    formDataToSend.append('expertise', JSON.stringify(selectedTopics));
    formDataToSend.append('linkedInUrl', formData.linkedIn);
    formDataToSend.append('contact', formData.contact);
    formDataToSend.append('email', formData.email);

    try {
      if (overviewData?.data) {
        await editOverview(formDataToSend).unwrap();
      } else {
        await createOverview(formDataToSend).unwrap();
      }
      setOpen(false);
    } catch (error) {
      console.error('Failed to save overview:', error);
    }
  };

  console.log(overviewData)
  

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
              {overviewData?.data ? 'Edit Overview' : 'Create Overview'}
            </Button>
            <Button 
              className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
              onClick={() => router.push(`/author-page/${overviewData.user}`)}
            >
             See Overview
            </Button>
          </div>
        </div>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{overviewData?.data ? 'Edit Overview' : 'Create Overview'}</DialogTitle>
        <DialogContent>
          <TextField 
            label="Name" 
            fullWidth 
            margin="dense" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <TextField 
            label="Email" 
            fullWidth 
            margin="dense" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <TextField 
            label="Contact" 
            fullWidth 
            margin="dense"
            value={formData.contact}
            onChange={(e) => setFormData({...formData, contact: e.target.value})}
          />
          <TextField
            label="Overview"
            fullWidth
            margin="dense"
            multiline
            rows={4}
            inputProps={{ maxLength: 180 }}
            value={formData.overview}
            onChange={(e) => setFormData({...formData, overview: e.target.value})}
          />
          <TextField 
            label="LinkedIn" 
            fullWidth 
            margin="dense"
            value={formData.linkedIn}
            onChange={(e) => setFormData({...formData, linkedIn: e.target.value})}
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
                  setFormData({ 
                    ...formData, 
                    photoUrl: file 
                  });
                }
              }}
            />
            <label htmlFor="imageUpload">
              <Button variant="contained" component="span">
                Upload Image
              </Button>
            </label>
            {formData.photoUrl && (
              <img
                src={typeof formData.photoUrl === 'string' 
                  ? formData.photoUrl 
                  : URL.createObjectURL(formData.photoUrl)}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-md mt-2"
              />
            )}
          </div>

          <FormControl fullWidth>
            <Autocomplete
              multiple
              id="checkboxes-tags-demo"
              options={topics?.data || []}
              defaultValue={[]}
              disableCloseOnSelect
              getOptionLabel={(option: any) => option?.topic}
              onChange={(event: any, value: any) => {
                setSelectedTopics(value.map((v: any) => v?._id));
              }}
              sx={{
                borderRadius: "16px",
              }}
                        renderOption={(props, option, { selected }) => {
                          return (
                            <li {...props} key={option?._id || option?.topic}>
                              <Checkbox
                                icon={icon}
                                checkedIcon={checkedIcon}
                                style={{ marginRight: 8 }}
                                checked={selected}
                              />
                              {option?.topic}
                            </li>
                          );
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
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
            onClick={handleSubmit}
          >
            {overviewData?.data ? 'Update' : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
